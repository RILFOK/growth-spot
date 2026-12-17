import type { Locale } from "@/shared/locales";
export function Services({ lang }: { lang: Locale }) {
  return (
    <section
      id="services"
      data-spy-section="services"
      className="border-t border-[var(--border-subtle)] py-14 lg:py-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6 lg:space-y-8">
        <div className="services-header flex flex-col xl:flex-row xl:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#EF4444] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>{lang === "en" ? "Services" : "Услуги"}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              {lang === "en" ? "Development services" : "Направления разработки"}
            </h2>
          </div>
          <div
            role="tablist"
            aria-label={lang === "en" ? "Main service areas" : "Основные направления услуг"}
            className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-xl bg-[#0F1014] border border-[var(--border-subtle)] xl:min-w-[680px]"
          >
            <button
              type="button"
              role="tab"
              id="dir-tab-web"
              aria-selected="true"
              tabIndex={0}
              aria-controls="servicesWorkspace"
              data-click="selectServiceDirection"
              className="dir-seg-btn px-3.5 py-2.5 rounded-lg flex items-center justify-between gap-2.5 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="seg-num font-mono-code text-xs text-[#EF4444] font-medium">01</span>
                <span className="text-xs sm:text-sm font-semibold">
                  {lang === "en" ? "Web development" : "Разработка сайтов"}
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[#64748B]">04</span>
            </button>
            <button
              type="button"
              role="tab"
              id="dir-tab-design"
              aria-selected="false"
              tabIndex={-1}
              aria-controls="servicesWorkspace"
              data-click="selectServiceDirection2"
              className="dir-seg-btn px-3.5 py-2.5 rounded-lg flex items-center justify-between gap-2.5 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="seg-num font-mono-code text-xs text-[#94A3B8] font-medium">02</span>
                <span className="text-xs sm:text-sm font-semibold">
                  {lang === "en" ? "Design and redesign" : "Дизайн и редизайн"}
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[#64748B]">04</span>
            </button>
            <button
              type="button"
              role="tab"
              id="dir-tab-systems"
              aria-selected="false"
              tabIndex={-1}
              aria-controls="servicesWorkspace"
              data-click="selectServiceDirection3"
              className="dir-seg-btn px-3.5 py-2.5 rounded-lg flex items-center justify-between gap-2.5 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="seg-num font-mono-code text-xs text-[#94A3B8] font-medium">03</span>
                <span className="text-xs sm:text-sm font-semibold">
                  {lang === "en" ? "Web systems" : "Веб-системы"}
                </span>
              </div>
              <span className="font-mono-code text-[10px] text-[#64748B]">04</span>
            </button>
          </div>
        </div>
        <div
          id="servicesWorkspace"
          role="tabpanel"
          aria-labelledby="dir-tab-web"
          className="dir-stage grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <aside className="lg:col-span-5 srv-surface rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                <span id="dirCodeLabel" className="font-mono-code text-[11px] text-[#EF4444]">
                  01 // WEB DEVELOPMENT
                </span>
                <span id="dirFocusTag" className="font-mono-code text-[10px] text-[#94A3B8]">
                  {lang === "en" ? "Structure · Conversion · SEO" : "Структура · Конверсия · SEO"}
                </span>
              </div>
              <div>
                <h3 id="dirTitle" className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                  {lang === "en" ? "Web development" : "Разработка сайтов"}
                </h3>
                <p
                  id="dirOverview"
                  className="text-xs sm:text-[13px] text-[#94A3B8] mt-1.5 leading-relaxed"
                />
              </div>
              <div
                id="dirSchematicBox"
                className="rounded-lg bg-[#070709] border border-[var(--border-subtle)] p-2.5 overflow-hidden"
              />
              <div className="space-y-1.5 pt-1">
                <div className="font-mono-code text-[10px] text-[#F8FAFC] uppercase tracking-wider">
                  {lang === "en" ? "Client outcomes" : "Результат для заказчика"}
                </div>
                <ul id="dirOutcomesList" className="space-y-1 text-xs text-[#94A3B8]" />
              </div>
            </div>
            <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <span className="font-mono-code text-[10px] text-[#64748B]">
                {lang === "en"
                  ? "Features follow the agreed scope"
                  : "Функциональность — по согласованному ТЗ"}
              </span>
              <a
                href="#contacts"
                className="btn-accent px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 shrink-0"
              >
                <span>{lang === "en" ? "Discuss your needs" : "Обсудить задачу"}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
          <div className="lg:col-span-7 srv-surface rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="px-5 py-3 border-b border-[var(--border-subtle)] bg-[#15171E] flex items-center justify-between gap-2">
              <span className="font-mono-code text-[11px] text-[#F8FAFC] uppercase tracking-wider">
                {lang === "en" ? "Individual services" : "Отдельные услуги направления"}
              </span>
            </div>
            <div
              id="subservicesContainer"
              className="divide-y divide-[var(--border-subtle)] flex-1 flex flex-col justify-between"
              style={{ overflowAnchor: "none" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
