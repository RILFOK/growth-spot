import nodemailer from "nodemailer";
import { mailEnabled } from "@/server/contact/settings";
import { parseRequest, bodyLimit, InvalidRequest } from "@/server/contact/request";

export const runtime = "nodejs";

// Single-process backstop. Apply per-client limits at the trusted edge before deployment.
let attempts: number[] = [];
let active = 0;
function failure(status: number) {
  return Response.json({ sent: false }, { status });
}

export async function POST(request: Request) {
  if (!mailEnabled()) return failure(503);
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (
    !host ||
    (origin !== "https://" + host && origin !== "http://" + host) ||
    !["same-origin", null].includes(request.headers.get("sec-fetch-site"))
  )
    return failure(403);
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) return failure(415);
  if (Number(request.headers.get("content-length")) > bodyLimit) return failure(413);
  const now = Date.now();
  attempts = attempts.filter((time) => time > now - 60_000);
  if (active >= 2 || attempts.length >= 10) return failure(429);
  attempts.push(now);
  active++;
  try {
    const message = await parseRequest(request);
    const port = Number(process.env.SMTP_PORT);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: process.env.SMTP_USERNAME, pass: process.env.SMTP_PASSWORD },
      disableFileAccess: true,
      disableUrlAccess: true,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 30_000,
    });
    const result = await transport.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_TO,
      subject: "Growth Spot — новая заявка",
      ...message,
    });
    if (!result.accepted.length) return failure(502);
    return Response.json({ sent: true });
  } catch (error) {
    return failure(error instanceof InvalidRequest ? error.status : 502);
  } finally {
    active--;
  }
}
