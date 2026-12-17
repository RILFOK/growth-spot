import type { Locale } from "@/shared/locales";
export function Faq({ lang }: { lang: Locale }) {
  return (
    <section
      id="faq"
      data-spy-section="faq"
      className="border-t border-[var(--border-subtle)] bg-[#0F1014]/35 py-20 lg:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#EF4444] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>{lang === "en" ? "Questions and answers" : "Вопросы и ответы"}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              {lang === "en"
                ? "Working terms and frequently asked questions"
                : "Условия работы и частые вопросы"}
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-md leading-relaxed">
            {lang === "en"
              ? "Choose a category or use search — answers about estimates, contracts, code handover and support are collected in one reference guide."
              : "Выберите раздел или воспользуйтесь поиском — ответы по оценке, договору, передаче кода и поддержке собраны в едином справочнике."}
          </p>
        </div>
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5 pb-2">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={lang === "en" ? "FAQ categories" : "Разделы вопросов"}
          >
            <button
              type="button"
              data-click="setFaqCategory"
              id="fcat-cost"
              aria-pressed="true"
              className="faq-cat-pill px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer"
            >
              <span className="pill-num font-mono-code text-[#94A3B8]">01</span>
              <span>{lang === "en" ? "Pricing and payment" : "Стоимость и оплата"}</span>
            </button>
            <button
              type="button"
              data-click="setFaqCategory2"
              id="fcat-dev"
              aria-pressed="false"
              className="faq-cat-pill px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer"
            >
              <span className="pill-num font-mono-code text-[#94A3B8]">02</span>
              <span>{lang === "en" ? "Development" : "Разработка"}</span>
            </button>
            <button
              type="button"
              data-click="setFaqCategory3"
              id="fcat-collab"
              aria-pressed="false"
              className="faq-cat-pill px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer"
            >
              <span className="pill-num font-mono-code text-[#94A3B8]">03</span>
              <span>{lang === "en" ? "Collaboration" : "Сотрудничество"}</span>
            </button>
            <button
              type="button"
              data-click="setFaqCategory4"
              id="fcat-handover"
              aria-pressed="false"
              className="faq-cat-pill px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer"
            >
              <span className="pill-num font-mono-code text-[#94A3B8]">04</span>
              <span>{lang === "en" ? "Project handover" : "Передача проекта"}</span>
            </button>
            <button
              type="button"
              data-click="setFaqCategory5"
              id="fcat-support"
              aria-pressed="false"
              className="faq-cat-pill px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer"
            >
              <span className="pill-num font-mono-code text-[#94A3B8]">05</span>
              <span>{lang === "en" ? "Support" : "Поддержка"}</span>
            </button>
            <button
              type="button"
              data-click="setFaqCategory6"
              id="fcat-all"
              aria-pressed="false"
              className="faq-cat-pill px-3.5 py-2 rounded-lg text-xs font-mono-code cursor-pointer"
            >
              {lang === "en" ? "All (23)" : "Все (23)"}
            </button>
          </div>
          <div className="relative w-full xl:w-72 shrink-0">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-code text-xs text-[#EF4444]">
              /
            </span>
            <input
              id="faqSearch"
              aria-label={lang === "en" ? "Search questions and answers" : "Поиск по вопросам и ответам"}
              type="search"
              data-input="searchFaq"
              placeholder={lang === "en" ? "Search questions..." : "Поиск по вопросам..."}
              className="w-full pl-8 pr-3.5 py-2 rounded-lg bg-[#070709] border border-[var(--border-subtle)] text-xs sm:text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#EF4444] transition-colors"
              data-gs-tip={
                lang === "en"
                  ? "Search all questions and answers"
                  : "Поиск по текстам всех вопросов и ответов"
              }
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 surface-panel rounded-xl overflow-hidden flex flex-col">
            <div className="px-5 py-3 border-b border-[var(--border-subtle)] bg-[#15171E] flex items-center justify-between gap-2">
              <span
                id="faqListHeader"
                className="font-mono-code text-[11px] text-[#94A3B8] uppercase tracking-wider"
              >
                {lang === "en" ? "01 // Pricing and payment" : "01 // Стоимость и оплата"}
              </span>
              <span id="faqListCount" className="font-mono-code text-[11px] text-[#64748B]">
                {lang === "en" ? "05 items" : "05 пунктов"}
              </span>
            </div>
            <div
              id="faqQuestionsList"
              className="custom-inner-scroll divide-y divide-[var(--border-subtle)] max-h-[380px] lg:h-[390px] overflow-y-auto"
            />
          </div>
          <div className="lg:col-span-7 surface-panel rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[390px]">
            <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                <span id="viewerDocCode" className="font-mono-code text-xs text-[#F8FAFC]">
                  DOC // FAQ-01
                </span>
                <span className="text-[#64748B]">·</span>
                <span id="viewerCatLabel" className="font-mono-code text-[11px] text-[#94A3B8]">
                  {lang === "en" ? "Pricing and payment" : "Стоимость и оплата"}
                </span>
              </div>
              <div id="viewerBadges" className="flex flex-wrap gap-1.5" />
            </div>
            <div id="viewerBody" className="doc-viewer-body my-auto py-5 space-y-3.5">
              <h3
                id="viewerQuestion"
                className="text-lg sm:text-2xl font-semibold text-[#F8FAFC] leading-snug"
              />
              <div
                id="viewerAnswer"
                className="space-y-3 text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed"
              />
            </div>
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono-code">
              <span className="text-[#64748B]">
                {lang === "en" ? "Growth Spot · Client guide" : "Growth Spot · Справочник заказчика"}
              </span>
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <button
                  type="button"
                  data-click="navigateFaq"
                  aria-label={lang === "en" ? "Previous question" : "Предыдущий вопрос"}
                  className="px-2.5 py-1 rounded bg-[#15171E] hover:text-[#F8FAFC] border border-[var(--border-subtle)] cursor-pointer"
                  data-gs-tip={lang === "en" ? "Previous question in the list" : "Предыдущий вопрос в списке"}
                >
                  ←
                </button>
                <span id="viewerCounter">01 / 05</span>
                <button
                  type="button"
                  data-click="navigateFaq2"
                  aria-label={lang === "en" ? "Next question" : "Следующий вопрос"}
                  className="px-2.5 py-1 rounded bg-[#15171E] hover:text-[#F8FAFC] border border-[var(--border-subtle)] cursor-pointer"
                  data-gs-tip={lang === "en" ? "Next question in the list" : "Следующий вопрос в списке"}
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
