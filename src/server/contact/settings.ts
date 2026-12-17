export function mailEnabled() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD, SMTP_FROM, SMTP_TO } = process.env;
  return Boolean(
    SMTP_HOST &&
    SMTP_USERNAME &&
    SMTP_PASSWORD &&
    SMTP_FROM &&
    SMTP_TO &&
    (SMTP_PORT === "465" || SMTP_PORT === "587"),
  );
}
