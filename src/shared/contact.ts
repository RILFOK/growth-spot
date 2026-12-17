export function detectContactChannel(raw: string) {
  const val = raw.trim();
  if (!val) return null;

  if (
    /^@[a-zA-Z0-9_]{3,32}$/.test(val) ||
    /^(https?:\/\/)?(t\.me|telegram\.me)\/[a-zA-Z0-9_]{3,32}\/?$/i.test(val)
  ) {
    return { key: "telegram", label: "Telegram" };
  }

  if (
    val.length <= 254 &&
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~\-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(val)
  ) {
    const [local, domain] = val.split("@");
    if (
      local.length > 64 ||
      local.startsWith(".") ||
      local.endsWith(".") ||
      local.includes("..") ||
      domain.split(".").some((part) => part.length > 63 || part.startsWith("-") || part.endsWith("-"))
    )
      return null;
    return { key: "email", label: "Email" };
  }

  const digits = val.replace(/\D/g, "");
  if (
    /^(?:\+?\d[\d\s-]*(?:\(\d+\)[\d\s-]*)?|\(\d+\)[\d\s-]*)\d$/.test(val) &&
    digits.length >= 10 &&
    digits.length <= 15
  ) {
    return { key: "phone", label: "Телефон" };
  }

  return null;
}
