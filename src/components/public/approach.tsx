import type { Locale } from "@/shared/locales";
import type { CSSProperties } from "react";
export function Approach({ lang }: { lang: Locale }) {
  return (
    <section
      id="approach"
      data-spy-section="approach"
      className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-20 lg:py-28 border-t border-[var(--border-subtle)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-5">
          <div className="text-xs font-mono-code text-[#EF4444] uppercase tracking-wider mb-2.5">
            {lang === "en" ? "Engineering approach" : "Инженерный подход"}
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            {lang === "en"
              ? "How we design and build web products"
              : "Как мы проектируем и собираем веб-продукты"}
          </h2>
        </div>
        <div className="lg:col-span-7 lg:flex lg:items-end lg:justify-end">
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl leading-relaxed">
            {lang === "en"
              ? "Predictable architecture, a defined scope and verifiable standards. Select an area to explore the implementation details."
              : "Предсказуемая архитектура, фиксированный объём задач и проверяемые стандарты. Выберите направление, чтобы изучить детали реализации."}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          id="stackColumn"
          className="lg:col-span-5 flex flex-col justify-between gap-2.5"
          role="group"
          aria-label={lang === "en" ? "Engineering standards" : "Инженерные стандарты разработки"}
        >
          <button
            type="button"
            id="app-btn-arch"
            data-key="arch"
            aria-pressed="true"
            style={{ "--stack-top": "5.5rem", "--stack-z": "10", "--card-bg": "#0F1014" } as CSSProperties}
            className="stack-tab flex-1 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer group flex flex-col justify-center"
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="font-mono-code text-[11px] text-[#EF4444]">
                {lang === "en" ? "01 / ARCHITECTURE & GROWTH" : "01 / АРХИТЕКТУРА И РОСТ"}
              </span>
              <span className="font-mono-code text-[10px] text-[#64748B] group-hover:text-[#94A3B8] transition-colors">
                {lang === "en" ? "Modularity" : "Модульность"}
              </span>
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {lang === "en" ? "Separation of layers and scalability" : "Разделение слоёв и масштабирование"}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 leading-snug">
              {lang === "en"
                ? "We separate the client, server and database to enable development without rebuilding the product."
                : "Изолируем клиент, сервер и базу данных для развития проекта без переделок."}
            </p>
          </button>
          <button
            type="button"
            id="app-btn-perf"
            data-key="perf"
            aria-pressed="false"
            style={{ "--stack-top": "6.1rem", "--stack-z": "20", "--card-bg": "#111218" } as CSSProperties}
            className="stack-tab flex-1 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer group flex flex-col justify-center"
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="font-mono-code text-[11px] text-[#94A3B8]">
                {lang === "en" ? "02 / INTERFACE & PERFORMANCE" : "02 / ИНТЕРФЕЙС И СКОРОСТЬ"}
              </span>
              <span className="font-mono-code text-[10px] text-[#64748B] group-hover:text-[#94A3B8] transition-colors">
                UI / Speed
              </span>
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {lang === "en" ? "Responsiveness and performance" : "Адаптивность и оптимизация"}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 leading-snug">
              {lang === "en"
                ? "Consistent experiences from smartphones to desktops and fast page loading."
                : "Корректные сценарии от смартфонов до десктопов и быстрая загрузка страниц."}
            </p>
          </button>
          <button
            type="button"
            id="app-btn-sec"
            data-key="sec"
            aria-pressed="false"
            style={{ "--stack-top": "6.7rem", "--stack-z": "30", "--card-bg": "#13151C" } as CSSProperties}
            className="stack-tab flex-1 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer group flex flex-col justify-center"
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="font-mono-code text-[11px] text-[#94A3B8]">
                {lang === "en" ? "03 / ACCESS & SCOPE" : "03 / ДОСТУП И ОБЪЁМ РАБОТ"}
              </span>
              <span className="font-mono-code text-[10px] text-[#64748B] group-hover:text-[#94A3B8] transition-colors">
                RBAC / Scope
              </span>
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {lang === "en" ? "Data protection and defined scope" : "Защита данных и фиксация задач"}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 leading-snug">
              {lang === "en"
                ? "Role-based access and an approved feature list before development begins."
                : "Ролевая модель доступа и утверждённый список функций до старта разработки."}
            </p>
          </button>
          <button
            type="button"
            id="app-btn-qa"
            data-key="qa"
            aria-pressed="false"
            style={{ "--stack-top": "7.3rem", "--stack-z": "40", "--card-bg": "#15171E" } as CSSProperties}
            className="stack-tab flex-1 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 cursor-pointer group flex flex-col justify-center"
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="font-mono-code text-[11px] text-[#94A3B8]">
                {lang === "en" ? "04 / QUALITY & HANDOVER" : "04 / КАЧЕСТВО И ПЕРЕДАЧА"}
              </span>
              <span className="font-mono-code text-[10px] text-[#64748B] group-hover:text-[#94A3B8] transition-colors">
                QA / Docs
              </span>
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {lang === "en" ? "Testing and documentation" : "Тестирование и документация"}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 leading-snug">
              {lang === "en"
                ? "Testing before launch, repository handover and instructions."
                : "Проверка сценариев перед запуском, передача репозитория и инструкций."}
            </p>
          </button>
        </div>
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-[5.5rem] approach-panel rounded-xl p-6 sm:p-7 flex flex-col justify-between min-h-[490px] sm:min-h-[470px]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                <span id="inspectorCode" className="font-mono-code text-xs text-[#F8FAFC]">
                  STANDARD // 01. ARCHITECTURE
                </span>
              </div>
              <span className="font-mono-code text-[11px] text-[#64748B] px-2.5 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)]">
                {lang === "en" ? "Engineering diagram" : "Инженерная схема"}
              </span>
            </div>
            <div
              id="inspectorBody"
              aria-live="polite"
              aria-atomic="true"
              className="inspector-content space-y-4 my-auto"
            >
              <div
                id="inspectorSvgWrap"
                className="svg-schematic rounded-lg p-3 h-[88px] flex items-center justify-center overflow-hidden"
              >
                <svg
                  viewBox="0 0 460 64"
                  className="w-full h-full max-w-[440px]"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="14"
                    width="110"
                    height="36"
                    rx="5"
                    fill="#121318"
                    stroke="#EF4444"
                    strokeOpacity="0.7"
                  />
                  <text
                    x="61"
                    y="30"
                    fill="#F8FAFC"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    UI / Client
                  </text>
                  <text
                    x="61"
                    y="42"
                    fill="#94A3B8"
                    fontFamily="Inter, sans-serif"
                    fontSize="8"
                    textAnchor="middle"
                  >
                    Next.js · React
                  </text>
                  <path d="M116 32 H175" stroke="#EF4444" strokeWidth="1.3" strokeDasharray="3 3" />
                  <polygon points="175,29 181,32 175,35" fill="#EF4444" />
                  <rect
                    x="181"
                    y="14"
                    width="104"
                    height="36"
                    rx="5"
                    fill="#121318"
                    stroke="rgba(248,250,252,0.2)"
                  />
                  <text
                    x="233"
                    y="30"
                    fill="#F8FAFC"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    API Layer
                  </text>
                  <text
                    x="233"
                    y="42"
                    fill="#94A3B8"
                    fontFamily="Inter, sans-serif"
                    fontSize="8"
                    textAnchor="middle"
                  >
                    Node · Logic
                  </text>
                  <path d="M285 32 H344" stroke="rgba(248,250,252,0.3)" strokeWidth="1.3" />
                  <polygon points="344,29 350,32 344,35" fill="#94A3B8" />
                  <rect
                    x="350"
                    y="14"
                    width="104"
                    height="36"
                    rx="5"
                    fill="#121318"
                    stroke="rgba(248,250,252,0.2)"
                  />
                  <text
                    x="402"
                    y="30"
                    fill="#F8FAFC"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    PostgreSQL
                  </text>
                  <text
                    x="402"
                    y="42"
                    fill="#94A3B8"
                    fontFamily="Inter, sans-serif"
                    fontSize="8"
                    textAnchor="middle"
                  >
                    Prisma ORM
                  </text>
                </svg>
              </div>
              <div className="space-y-1.5">
                <h3 id="inspectorTitle" className="text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Modular architecture" : "Модульная архитектура"}
                </h3>
                <p id="inspectorSummary" className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {lang === "en"
                    ? "We separate the interface, server logic and database. New sections, client portals and integrations can be added as independent modules."
                    : "Разделяем интерфейс, серверную логику и базу данных. Новые разделы, личный кабинет или интеграции подключаются как отдельные модули."}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-lg bg-[#070709] border border-[var(--border-subtle)] p-3.5 space-y-2">
                  <div className="font-mono-code text-[11px] text-[#EF4444] uppercase">
                    {lang === "en" ? "Technical implementation" : "Техническая реализация"}
                  </div>
                  <ul id="inspectorTechList" className="space-y-1.5 text-xs text-[#F8FAFC]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>
                        {lang === "en"
                          ? "Next.js and TypeScript components"
                          : "Компоненты на Next.js и TypeScript"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>
                        {lang === "en"
                          ? "Typed data model with Prisma"
                          : "Типизированная модель данных с Prisma"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>
                        {lang === "en"
                          ? "Isolated adapters for external APIs"
                          : "Изолированные адаптеры для внешних API"}
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="rounded-lg bg-[#070709] border border-[var(--border-subtle)] p-3.5 space-y-2">
                  <div className="font-mono-code text-[11px] text-[#94A3B8] uppercase">
                    {lang === "en" ? "Business benefits" : "Польза для бизнеса"}
                  </div>
                  <ul id="inspectorBizList" className="space-y-1.5 text-xs text-[#94A3B8]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#64748B]">→</span>
                      <span>
                        {lang === "en"
                          ? "Incremental product development"
                          : "Возможность поэтапного развития продукта"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#64748B]">→</span>
                      <span>
                        {lang === "en"
                          ? "Clear code structure for ongoing maintenance"
                          : "Понятная структура кода для дальнейшего сопровождения"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#64748B]">→</span>
                      <span>
                        {lang === "en"
                          ? "Freedom from website builder limitations"
                          : "Независимость от ограничений конструкторов"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span id="inspectorFooterNote" className="font-mono-code text-[11px] text-[#64748B]">
                {lang === "en"
                  ? "Standards: Separation of layers · Scalability"
                  : "Стандарты: Разделение слоёв · Масштабируемость"}
              </span>
              <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-[#94A3B8]">
                <button
                  type="button"
                  data-approach-cycle="-1"
                  aria-label={lang === "en" ? "Previous standard" : "Предыдущий стандарт"}
                  className="px-2.5 py-1 rounded bg-[#15171E] hover:text-[#F8FAFC] border border-[var(--border-subtle)] cursor-pointer"
                >
                  ←
                </button>
                <span id="inspectorCounter">01 / 04</span>
                <button
                  type="button"
                  data-approach-cycle="1"
                  aria-label={lang === "en" ? "Next standard" : "Следующий стандарт"}
                  className="px-2.5 py-1 rounded bg-[#15171E] hover:text-[#F8FAFC] border border-[var(--border-subtle)] cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
