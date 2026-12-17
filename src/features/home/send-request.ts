import type { Locale } from "@/shared/locales";

export async function sendRequest(form: HTMLFormElement, files: File[], reset: () => void, lang: Locale) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  if (button.disabled) return;
  button.disabled = true;
  const body = new FormData(form);
  body.delete("files");
  files.forEach((file) => body.append("files", file));
  const status = document.getElementById("mailStatus")!;
  const ru = lang === "ru";
  status.textContent = ru ? "Отправка…" : "Sending…";
  try {
    const response = await fetch(form.action, { method: "POST", body, redirect: "error" });
    if (response.ok && (await response.json()).sent === true) {
      reset();
      status.textContent = ru ? "Заявка отправлена." : "Request sent.";
    } else if (response.status === 413) {
      status.textContent = ru
        ? "Вложения слишком большие для почты. Уменьшите размер или отправьте ссылку."
        : "Attachments exceed the email limit. Send smaller files or a link.";
    } else if (response.status === 429) {
      status.textContent = ru
        ? "Слишком много попыток. Попробуйте позже."
        : "Too many attempts. Please try again later.";
    } else throw new Error();
  } catch {
    status.textContent = ru
      ? "Не удалось отправить заявку. Повторите попытку или напишите нам в Telegram."
      : "Delivery failed. Try again or contact us on Telegram.";
  } finally {
    button.disabled = false;
  }
}
