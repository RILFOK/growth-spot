import type { Locale } from "@/shared/locales";

const email = "hello@growth-spot.ru";
const telegram = "growth_spot_ru";

export function DirectContacts({ lang }: { lang: Locale }) {
  const channels = [
    { label: "Telegram", href: `https://t.me/${telegram}`, text: `@${telegram}` },
    { label: lang === "ru" ? "Электронная почта" : "Email", href: `mailto:${email}`, text: email },
  ];

  return (
    <section
      id="contacts"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="scroll-mt-24 space-y-2.5 rounded-xl border border-rule bg-panel p-4 font-mono sm:p-5"
    >
      <h2 id="contact-title" className="text-[11px] tracking-wider text-secondary uppercase">
        {lang === "ru" ? "Прямые каналы" : "Direct channels"}
      </h2>
      {channels.map(({ label, href, text }) => (
        <a
          key={href}
          href={href}
          className="block rounded-lg border border-rule bg-canvas px-3.5 py-2.5 text-xs transition-colors hover:border-ink/20 hover:text-accent sm:text-sm"
        >
          <span className="block text-[10px] text-secondary">{label}</span>
          {text}
        </a>
      ))}
    </section>
  );
}
