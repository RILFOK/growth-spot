import type { Locale } from "@/shared/locales";
import type { CSSProperties } from "react";
export function Hero({ lang }: { lang: Locale }) {
  return (
    <section
      id="top"
      data-spy-section="top"
      className="relative min-h-[calc(100vh-4.5rem)] flex flex-col justify-between overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div className="absolute inset-0 hero-grid-base pointer-events-none z-0" />
      <div id="heroGridSpot" className="absolute inset-0 hero-grid-spotlight pointer-events-none z-0" />
      <canvas id="globe3dCanvas" className="absolute inset-0 w-full h-full pointer-events-none z-0" />
      <div
        id="heroGlobeGlow"
        className="pointer-events-none absolute w-[520px] h-[520px] rounded-full bg-[#EF4444]/10 blur-[140px] z-0"
        style={{ left: "72%", top: "48%", transform: "translate(-50%,-50%)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent pointer-events-none z-[1]" />
      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-fade-1 inline-flex items-center gap-2 text-xs font-mono-code text-[#94A3B8] tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>
                {lang === "en"
                  ? "Independent web studio · Design and development"
                  : "Независимая веб-студия · Проектирование и разработка"}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-[#F8FAFC] leading-[1.12]">
              <span className="mask-line">
                <span className="mask-word" style={{ "--d": "40ms" } as CSSProperties}>
                  {lang === "en" ? "We build websites" : "Разрабатываем сайты"}
                </span>
              </span>
              <span className="mask-line">
                <span className="mask-word" style={{ "--d": "120ms" } as CSSProperties}>
                  {lang === "en" ? "and " : "и "}
                  <span className="text-[#EF4444]">{lang === "en" ? "web systems" : "веб-системы"}</span>
                </span>
              </span>
              <span className="mask-line">
                <span className="mask-word" style={{ "--d": "200ms" } as CSSProperties}>
                  {lang === "en" ? "for businesses" : "для бизнеса"}
                </span>
              </span>
            </h1>
            <p className="hero-fade-3 text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
              {lang === "en"
                ? "We design interfaces, develop web applications and integrate services tailored to your business. From the first discussion to launch and further development."
                : "Проектируем интерфейсы, разрабатываем веб-приложения и интегрируем сервисы под задачи вашего бизнеса. От первого обсуждения до запуска и дальнейшего развития."}
            </p>
            <div className="hero-fade-4 pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#contacts"
                id="magneticCta"
                className="btn-primary px-6 py-3.5 rounded-lg text-sm sm:text-base font-medium cursor-pointer group inline-flex items-center justify-center"
              >
                <span className="mag-inner">
                  <span>{lang === "en" ? "Discuss a project" : "Обсудить проект"}</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
              </a>
              <a
                href="#projects"
                className="btn-secondary px-6 py-3.5 rounded-lg text-sm sm:text-base font-medium inline-flex items-center justify-center"
              >
                {lang === "en" ? "Explore projects" : "Посмотреть проекты"}
              </a>
            </div>
          </div>
          <div id="heroArchitecture" className="lg:col-span-6">
            <div className="surface-panel hero-arch-panel rounded-xl p-4 sm:p-6 shadow-2xl">
              <div className="arch-heading">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="arch-mark" aria-hidden="true">
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="8" y="2.5" width="8" height="6" rx="1.4" />
                      <rect x="2.5" y="15.5" width="7" height="6" rx="1.4" />
                      <rect x="14.5" y="15.5" width="7" height="6" rx="1.4" />
                      <path d="M12 8.5v3.5H6v3.5m6-3.5h6v3.5" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#F8FAFC] leading-snug">
                      {lang === "en" ? "Web product architecture" : "Архитектура веб-продукта"}
                    </div>
                    <div className="text-[11px] text-[#94A3B8] mt-0.5">
                      {lang === "en" ? "Interface · Data · Integrations" : "Интерфейс · Данные · Интеграции"}
                    </div>
                  </div>
                </div>
                <span className="arch-mini-label">DEMO / 01</span>
              </div>
              <div
                className="arch-tabs"
                role="group"
                aria-label={lang === "en" ? "Architecture layers" : "Слои архитектуры"}
              >
                <button
                  type="button"
                  data-click="highlightArch"
                  id="arch-tab-client"
                  className="arch-tab cursor-pointer"
                  aria-pressed="true"
                >
                  {lang === "en" ? "Client" : "Клиент"}
                </button>
                <button
                  type="button"
                  data-click="highlightArch2"
                  id="arch-tab-admin"
                  className="arch-tab cursor-pointer"
                  aria-pressed="false"
                >
                  {lang === "en" ? "Admin panel" : "Админ-панель"}
                </button>
                <button
                  type="button"
                  data-click="highlightArch3"
                  id="arch-tab-backend"
                  className="arch-tab cursor-pointer"
                  aria-pressed="false"
                >
                  {lang === "en" ? "Server and database" : "Сервер и БД"}
                </button>
              </div>
              <div className="arch-topology">
                <div id="node-client" className="arch-node is-active">
                  <div className="arch-node-title">
                    <span className="arch-number">01</span>
                    {lang === "en" ? " Website / app" : " Сайт / приложение"}
                  </div>
                  <div className="arch-preview" aria-hidden="true">
                    <div className="arch-browser">
                      <i />
                      <i />
                      <i />
                      <span className="arch-mini-label ml-auto">WEB</span>
                    </div>
                    <div className="p-2.5 flex items-center gap-2">
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="text-[11px] font-semibold text-[#F8FAFC]">
                          {lang === "en" ? "Your product" : "Ваш продукт"}
                        </div>
                        <div className="w-4/5 h-1 rounded bg-white/25" />
                        <div className="w-3/5 h-1 rounded bg-white/10" />
                        <span className="inline-block mt-1 px-2 py-1 rounded bg-[#EF4444] text-[9px] font-medium text-white">
                          {lang === "en" ? "Send an inquiry" : "Оставить заявку"}
                        </span>
                      </div>
                      <div className="w-[31%] shrink-0 h-12 rounded border border-white/10 bg-[#15171E] flex items-center justify-center">
                        <svg
                          width="25"
                          height="25"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#94a3b8"
                          strokeWidth="1.2"
                        >
                          <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z" />
                          <path d="m3 7 9 5 9-5M12 12v10" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div id="node-admin" className="arch-node">
                  <div className="arch-node-title">
                    <span className="arch-number">02</span>
                    {lang === "en" ? " Admin panel" : " Админ-панель"}
                  </div>
                  <div className="arch-preview" aria-hidden="true">
                    <div className="arch-browser">
                      <span className="arch-mini-label">{lang === "en" ? "Management" : "Управление"}</span>
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/30" />
                    </div>
                    <div className="arch-order">
                      <span>{lang === "en" ? "Inquiry #04" : "Заявка #04"}</span>
                      <span className="text-[#EF4444]">{lang === "en" ? "New" : "Новая"}</span>
                    </div>
                    <div className="arch-order">
                      <span>{lang === "en" ? "Order #03" : "Заказ #03"}</span>
                      <span className="text-[#94A3B8]">{lang === "en" ? "Paid" : "Оплачен"}</span>
                    </div>
                    <div className="arch-order">
                      <span>{lang === "en" ? "Content" : "Контент"}</span>
                      <span className="text-[#94A3B8]">{lang === "en" ? "Access" : "Доступ"}</span>
                    </div>
                  </div>
                </div>
              </div>
              <svg
                className="arch-wire arch-wire-desktop"
                viewBox="0 0 400 32"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M100 0 V16 H300 V0 M200 16 V32"
                  stroke="rgba(248,250,252,0.22)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  id="archActivePath"
                  d="M100 0 V16 H200 V32"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  className="arch-flow-line"
                />
                <circle cx="200" cy="16" r="2.5" fill="#EF4444" />
              </svg>
              <svg className="arch-wire arch-wire-mobile" viewBox="0 0 100 24" fill="none" aria-hidden="true">
                <path d="M50 0V24" stroke="#EF4444" strokeWidth="1.5" className="arch-flow-line" />
                <circle cx="50" cy="12" r="2.5" fill="#EF4444" />
              </svg>
              <div id="node-backend" className="arch-node arch-backend">
                <div className="arch-module">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="7" rx="2" />
                    <rect x="3" y="14" width="18" height="7" rx="2" />
                    <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6m-6 11h6" />
                  </svg>
                  <strong>{lang === "en" ? "Server and API" : "Сервер и API"}</strong>
                  <small>{lang === "en" ? "Logic, authentication" : "Логика, авторизация"}</small>
                </div>
                <div className="arch-module">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <ellipse cx="12" cy="5" rx="8" ry="3" />
                    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
                  </svg>
                  <strong>{lang === "en" ? "Database" : "База данных"}</strong>
                  <small>{lang === "en" ? "Orders, clients" : "Заказы, клиенты"}</small>
                </div>
                <div className="arch-module">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 3v5m8-5v5M5 8h14v2a7 7 0 0 1-7 7v4m-7-11v0" />
                    <path d="M5 10a7 7 0 0 0 7 7" />
                  </svg>
                  <strong>{lang === "en" ? "Integrations" : "Интеграции"}</strong>
                  <small>{lang === "en" ? "CRM, payments" : "CRM, оплаты"}</small>
                </div>
              </div>
              <div id="archCaption" className="arch-caption" aria-live="polite">
                <i className="arch-caption-dot" aria-hidden="true" />
                <span>
                  {lang === "en"
                    ? "Website or application: a responsive interface and a clear path to an inquiry or order."
                    : "Сайт или приложение: адаптивный интерфейс и понятный путь к заявке или заказу."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 border-t border-[var(--border-subtle)] bg-[#0F1014]/65 backdrop-blur-md py-3.5 marquee-wrapper marquee-mask">
        <div className="marquee-track items-center">
          <div className="marquee-cycle">
            <div className="marquee-set flex items-center gap-6 text-xs sm:text-[13px] font-mono-code text-[#94A3B8]">
              <span className="text-[#F8FAFC] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                Next.js
              </span>
              <span className="text-[#64748B]">/</span>
              <span>React</span>
              <span className="text-[#64748B]">/</span>
              <span>TypeScript</span>
              <span className="text-[#64748B]">/</span>
              <span>Node.js</span>
              <span className="text-[#64748B]">/</span>
              <span>Tailwind CSS</span>
              <span className="text-[#64748B]">/</span>
              <span>PostgreSQL</span>
              <span className="text-[#64748B]">/</span>
              <span>Prisma</span>
              <span className="text-[#64748B]">/</span>
              <span>Git</span>
              <span className="text-[#64748B]">/</span>
              <span>Docker</span>
              <span className="text-[#64748B]">/</span>
            </div>
          </div>
          <div className="marquee-cycle" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
