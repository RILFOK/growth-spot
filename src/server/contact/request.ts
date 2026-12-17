import { detectContactChannel } from "@/shared/contact";

const MiB = 1024 * 1024;
const fileLimit = 25 * MiB;
const fileCount = 5;
const configuredLimit = Number(process.env.SMTP_MAX_TOTAL_MIB);
const totalLimit =
  Number.isInteger(configuredLimit) && configuredLimit > 0
    ? Math.min(fileCount * fileLimit, configuredLimit * MiB)
    : 15 * MiB;
export const bodyLimit = totalLimit + 128 * 1024;

export class InvalidRequest extends Error {
  constructor(readonly status = 400) {
    super("Invalid contact request");
  }
}

const signatures = {
  pdf: ["255044462d"],
  png: ["89504e470d0a1a0a"],
  docx: ["504b0304"],
  zip: ["504b0304", "504b0506"],
  fig: ["6669672d6b697769", "504b0304"],
};

async function readAttachments(data: FormData) {
  const files = data.getAll("files");
  if (files.length > fileCount) throw new InvalidRequest(413);
  const attachments = [];
  let total = 0;
  for (const file of files) {
    if (typeof file === "string") throw new InvalidRequest();
    if (!file.name && !file.size) continue;
    total += file.size;
    if (file.size > fileLimit || total > totalLimit) throw new InvalidRequest(413);
    const filename = file.name.normalize("NFC");
    if (!/^[\p{L}\p{N} _().-]{1,140}\.(pdf|docx|zip|fig|png)$/iu.test(filename)) throw new InvalidRequest();
    const ext = filename.slice(filename.lastIndexOf(".") + 1).toLowerCase() as keyof typeof signatures;
    const content = Buffer.from(await file.arrayBuffer());
    const head = content.subarray(0, 8).toString("hex");
    if (!signatures[ext].some((sig) => head.startsWith(sig))) throw new InvalidRequest();
    attachments.push({ filename, content, contentType: "application/octet-stream" });
  }
  return attachments;
}

export async function parseRequest(req: Request) {
  // Limit the stream before parsing multipart, even for requests without a trusted size.
  let size = 0;
  const reader = req.body?.getReader();
  if (!reader) throw new InvalidRequest();
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > bodyLimit) {
      await reader.cancel();
      throw new InvalidRequest(413);
    }
    chunks.push(value);
  }
  const data = await new Response(Buffer.concat(chunks), {
    headers: { "content-type": req.headers.get("content-type")! },
  })
    .formData()
    .catch(() => {
      throw new InvalidRequest();
    });
  function field(key: string, limit = 180) {
    const values = data.getAll(key);
    const item = values[0] ?? "";
    if (
      values.length > 1 ||
      typeof item !== "string" ||
      item.length > limit ||
      (key !== "task" && /[\r\n]/.test(item)) ||
      item.includes("\0")
    )
      throw new InvalidRequest();
    return item.trim();
  }
  const name = field("name");
  const contact = field("contact", 254);
  const task = field("task", 12000);
  const website = field("website", 2048);
  const channel = detectContactChannel(contact);
  if (
    name.length < 2 ||
    !task ||
    !channel ||
    field("consentPrivacy") !== "on" ||
    field("consentOffer") !== "on"
  )
    throw new InvalidRequest();
  if (website) {
    const url = URL.canParse(website) ? new URL(website) : null;
    if (
      !url ||
      !/^https?:\/\//i.test(website) ||
      !url.hostname.includes(".") ||
      url.username ||
      url.password ||
      /\s/.test(website)
    )
      throw new InvalidRequest();
  }
  const text = [
    "Имя: " + name,
    channel.label + ": " + contact,
    "Направление: " + field("direction"),
    "Компания: " + field("company"),
    "Бюджет: " + field("budget"),
    "Сроки: " + field("timeline"),
    "Сайт: " + website,
    "Обработка данных и оферта: отмечены оба согласия",
    "",
    "Задача:",
    task,
  ].join("\n");
  return { text, attachments: await readAttachments(data) };
}
