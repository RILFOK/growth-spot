import type { Locale } from "@/shared/locales";
export function Projects({ lang }: { lang: Locale }) {
  return (
    <section
      id="projects"
      data-spy-section="projects"
      className="border-t border-[var(--border-subtle)] py-10 lg:py-12"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 space-y-4">
        <div className="gs-project-heading flex flex-col xl:flex-row xl:items-end xl:flex-wrap justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#EF4444] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>{lang === "en" ? "Demo projects" : "Демонстрационные проекты"}</span>
            </div>
            <h2 className="gs-project-title text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              {lang === "en" ? "Interface and web system concepts" : "Концепции интерфейсов и веб-систем"}
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2 min-w-0">
            <div
              role="group"
              aria-label={lang === "en" ? "Demo project categories" : "Категории демонстрационных проектов"}
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                id="cat-btn-sites"
                aria-pressed="true"
                data-click="gsSelectProjectCategory"
                className="gs-cat-btn px-2.5 xl:px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center cursor-pointer"
              >
                <span>{lang === "en" ? "Websites" : "Сайты"}</span>
              </button>
              <button
                type="button"
                id="cat-btn-ecommerce"
                aria-pressed="false"
                data-click="gsSelectProjectCategory2"
                className="gs-cat-btn px-2.5 xl:px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center cursor-pointer"
              >
                <span>{lang === "en" ? "Online stores" : "Интернет-магазины"}</span>
              </button>
              <button
                type="button"
                id="cat-btn-redesign"
                aria-pressed="false"
                data-click="gsSelectProjectCategory3"
                className="gs-cat-btn px-2.5 xl:px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center cursor-pointer"
              >
                <span>{lang === "en" ? "Design and redesign" : "Дизайн и редизайн"}</span>
              </button>
              <button
                type="button"
                id="cat-btn-systems"
                aria-pressed="false"
                data-click="gsSelectProjectCategory4"
                className="gs-cat-btn px-2.5 xl:px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center cursor-pointer"
              >
                <span>{lang === "en" ? "Web systems" : "Веб-системы"}</span>
              </button>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                data-click="gsStepAllProjects"
                aria-label={lang === "en" ? "Previous project" : "Предыдущий проект"}
                className="w-8 h-8 rounded-lg bg-[#0F1014] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-mono-code text-xs text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center cursor-pointer"
              >
                ←
              </button>
              <span
                id="projectStepCounter"
                className="font-mono-code text-xs text-[#64748B] px-1 tabular-nums"
              >
                01/05
              </span>
              <button
                type="button"
                data-click="gsStepAllProjects2"
                aria-label={lang === "en" ? "Next project" : "Следующий проект"}
                className="w-8 h-8 rounded-lg bg-[#0F1014] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-mono-code text-xs text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>
        <div className="gs-project-grid grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
          <div className="xl:col-span-8 gs-surface min-w-0 rounded-xl overflow-hidden flex flex-col">
            <div className="gs-preview-header px-4 py-2 border-b border-[var(--border-subtle)] bg-[#15171E]">
              <div id="previewProductTitle" className="text-xs font-medium text-[#F8FAFC] min-w-0">
                {lang === "en"
                  ? "MONOLIT — Design and construction company"
                  : "MONOLIT — Проектно-строительная компания"}
              </div>
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <div
                  id="categoryVariantsSwitch"
                  className="hidden items-center gap-1 p-0.5 rounded-md bg-[#0F1014] border border-[var(--border-subtle)]"
                />
                <span id="previewBadge" className="font-mono-code text-[11px] text-[#94A3B8]">
                  {lang === "en" ? "Website concept" : "Концепция сайта"}
                </span>
              </div>
            </div>
            <div id="previewViewport" className="viewport-stage stage-fade">
              <div id="mainScaleHost" className="demo-scale-host">
                <div id="mainCanvasUnit" className="demo-canvas-unit" />
              </div>
            </div>
          </div>
          <aside
            id="projectInfoAside"
            className="xl:col-span-4 gs-surface min-w-0 rounded-xl p-4 sm:p-5 flex flex-col justify-between stage-fade"
          >
            <div id="infoBodyContent" className="info-body-locked space-y-2.5">
              <div className="pb-2 border-b border-[var(--border-subtle)] space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono-code text-[11px]">
                  <span id="infoCategory" className="text-[#EF4444]">
                    {lang === "en" ? "Websites" : "Сайты"}
                  </span>
                </div>
                <h3 id="infoTitle" className="text-base sm:text-lg font-bold text-[#F8FAFC] leading-snug">
                  {lang === "en"
                    ? "MONOLIT — Engineering company website"
                    : "MONOLIT — Корпоративный сайт инженерной компании"}
                </h3>
              </div>
              <p id="infoSummary" className="text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed" />
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                <div className="font-mono-code text-[11px] text-[#F8FAFC] uppercase tracking-wider">
                  {lang === "en" ? "Planned features" : "Планируемые возможности"}
                </div>
                <ul id="infoFeatures" className="space-y-1 text-xs text-[#94A3B8]" />
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                <div className="font-mono-code text-[11px] text-[#64748B] uppercase tracking-wider">
                  {lang === "en" ? "Proposed stack" : "Предлагаемый стек"}
                </div>
                <div
                  id="infoStack"
                  className="flex flex-wrap gap-1.5 font-mono-code text-[11px] text-[#F8FAFC]"
                />
              </div>
            </div>
            <div className="pt-3 mt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-2 shrink-0">
              <button
                type="button"
                id="viewExamplesBtn"
                data-action="view-examples"
                disabled
                aria-disabled="true"
                title={
                  lang === "en"
                    ? "The examples catalogue is not connected yet"
                    : "Каталог примеров ещё не подключён"
                }
                className="btn-gs-secondary px-3 py-2 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-not-allowed"
              >
                <span>{lang === "en" ? "View examples" : "Смотреть примеры"}</span>
                <span className="font-mono-code text-[#EF4444]" aria-hidden="true">
                  ↗
                </span>
              </button>
              <a
                href="#contacts"
                className="btn-gs-primary px-3 py-2 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5"
              >
                <span>{lang === "en" ? "Discuss a project" : "Обсудить проект"}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
        </div>
        <div
          id="thumbnailsStrip"
          role="group"
          aria-label={
            lang === "en"
              ? "Demo project category previews"
              : "Категории демонстрационных проектов — миниатюры"
          }
          className="thumbs-strip"
        />
      </div>
    </section>
  );
}
