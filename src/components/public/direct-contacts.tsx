import type { Locale } from "@/shared/locales";
export function DirectContacts({ lang }: { lang: Locale }) {
  return (
    <div className="surface-panel rounded-xl p-4 sm:p-5 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-[11px] text-[#64748B] uppercase tracking-wider">
          {lang === "en" ? "Direct channels" : "Прямые каналы"}
        </span>
        <span className="font-mono-code text-[10px] text-[#94A3B8]">
          {lang === "en" ? "One click away" : "В один клик"}
        </span>
      </div>
      <div className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#070709] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors">
        <div className="min-w-0">
          <span className="font-mono-code text-[10px] text-[#64748B] block">Telegram</span>
          <a
            href="https://t.me/growth_spot_ru"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code text-xs sm:text-sm text-[#F8FAFC] group-hover:text-[#EF4444] transition-colors truncate block"
          >
            @growth_spot_ru
          </a>
        </div>
        <button
          type="button"
          data-click="copyTextValue"
          className="shrink-0 px-2.5 py-1.5 rounded bg-[#15171E] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-mono-code text-[11px] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          data-gs-tip={lang === "en" ? "Copy contact to clipboard" : "Скопировать контакт в буфер обмена"}
        >
          {lang === "en" ? "Copy" : "Копировать"}
        </button>
      </div>
      <div className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#070709] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors">
        <div className="min-w-0">
          <span className="font-mono-code text-[10px] text-[#64748B] block">
            {lang === "en" ? "Email" : "Электронная почта"}
          </span>
          <a
            href="mailto:hello@growth-spot.ru"
            className="font-mono-code text-xs sm:text-sm text-[#F8FAFC] group-hover:text-[#EF4444] transition-colors truncate block"
          >
            hello@growth-spot.ru
          </a>
        </div>
        <button
          type="button"
          data-click="copyTextValue2"
          className="shrink-0 px-2.5 py-1.5 rounded bg-[#15171E] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-mono-code text-[11px] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          data-gs-tip={lang === "en" ? "Copy contact to clipboard" : "Скопировать контакт в буфер обмена"}
        >
          {lang === "en" ? "Copy" : "Копировать"}
        </button>
      </div>
    </div>
  );
}
