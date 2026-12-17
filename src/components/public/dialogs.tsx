import type { Locale } from "@/shared/locales";
export function Dialogs({ lang }: { lang: Locale }) {
  return (
    <>
      <button
        type="button"
        data-click="gsNavigateSection"
        aria-label={lang === "en" ? "Back to top" : "Наверх"}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#0F1014]/90 backdrop-blur-md border border-white/[0.04] hover:border-[#EF4444] flex items-center justify-center shadow-xl transition-colors cursor-pointer group"
        data-gs-tip={lang === "en" ? "Return to the top of the page" : "Вернуться к началу страницы"}
      >
        <svg
          className="absolute left-1/2 top-1/2 w-11 h-11 -translate-x-1/2 -translate-y-1/2 -rotate-90 pointer-events-none"
          viewBox="0 0 44 44"
          aria-hidden="true"
        >
          <circle cx="22" cy="22" r="21" fill="none" stroke="rgba(248,250,252,0.08)" strokeWidth="2" />
          <circle
            id="scrollRingCircle"
            cx="22"
            cy="22"
            r="21"
            fill="none"
            stroke="#EF4444"
            strokeWidth="2"
            strokeDasharray="131.94689145"
            strokeDashoffset="131.94689145"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-mono-code text-xs text-[#F8FAFC] group-hover:text-[#EF4444] transition-colors">
          ↑
        </span>
      </button>
      <div
        id="cmdPalette"
        role="dialog"
        aria-modal="true"
        aria-label={lang === "en" ? "Quick navigation" : "Быстрая навигация"}
        aria-hidden="true"
        inert
        className="overlay-fade fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm pt-24 p-4"
      >
        <div className="modal-scale w-full max-w-lg rounded-xl bg-[#0F1014] border border-[var(--border-strong)] shadow-2xl overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center gap-3">
            <svg
              className="w-4 h-4 shrink-0 text-[#EF4444]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
            <input
              id="cmdInput"
              type="text"
              role="combobox"
              aria-label={lang === "en" ? "Site search" : "Поиск по сайту"}
              aria-autocomplete="list"
              aria-controls="cmdResults"
              aria-expanded="false"
              autoComplete="off"
              spellCheck="false"
              placeholder={lang === "en" ? "Search the website..." : "Поиск по сайту..."}
              className="w-full min-w-0 bg-transparent text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
            />
            <button
              type="button"
              id="cmdClear"
              aria-label={lang === "en" ? "Clear search" : "Очистить поиск"}
              className="hidden font-mono-code text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-1.5 py-0.5 cursor-pointer"
            >
              ✕
            </button>
            <button
              type="button"
              data-click="closeCmdPalette"
              aria-label={lang === "en" ? "Close search (Esc)" : "Закрыть поиск (Esc)"}
              className="font-mono-code text-[11px] text-[#64748B] hover:text-[#F8FAFC] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] cursor-pointer"
            >
              ESC
            </button>
          </div>
          <div
            id="cmdResultScroll"
            className="custom-inner-scroll p-2 min-h-0 overflow-y-auto text-xs sm:text-sm"
          >
            <div
              id="cmdResults"
              role="listbox"
              aria-label={lang === "en" ? "Search results" : "Результаты поиска"}
              className="space-y-1"
            />
            <div id="cmdEmpty" hidden className="px-4 py-6 text-center text-[#94A3B8]">
              {lang === "en"
                ? "No results. Try a different word or a shorter query."
                : "Ничего не найдено. Попробуйте другое слово или сократите запрос."}
            </div>
          </div>
          <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px] text-[#94A3B8]">
            <span id="cmdStatus" role="status" aria-live="polite" />
            <span className="hidden sm:inline">
              {lang === "en"
                ? "↑ ↓ Select · Enter Open · Esc Close"
                : "↑ ↓ Выбор · Enter Открыть · Esc Закрыть"}
            </span>
          </div>
        </div>
      </div>
      <div
        id="cabinetModal"
        role="dialog"
        aria-modal="true"
        aria-hidden="true"
        inert
        aria-labelledby="cabinetModalTitle"
        className="overlay-fade fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <div className="modal-scale w-full max-w-md surface-panel rounded-xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-code text-xs text-[#EF4444]">
              {lang === "en" ? "Section status" : "Статус раздела"}
            </span>
            <button
              type="button"
              data-click="closeAllModals"
              aria-label={lang === "en" ? "Close dialog" : "Закрыть окно"}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#15171E] cursor-pointer"
              data-gs-tip={lang === "en" ? "Close dialog (Esc)" : "Закрыть окно (Esc)"}
            >
              ✕
            </button>
          </div>
          <h3 id="cabinetModalTitle" className="text-lg font-semibold text-[#F8FAFC]">
            {lang === "en" ? "Client portal" : "Личный кабинет клиента"}
          </h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            {lang === "en"
              ? "The client portal is being designed for future releases of the Growth Spot platform. Clients will be able to track development stages, approve materials and manage project documents."
              : "Раздел личного кабинета находится в проектировании и запланирован для следующих версий платформы Growth Spot. В нём заказчики смогут отслеживать этапы разработки, согласовывать материалы и работать с документами по проекту."}
          </p>
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              data-click="closeAllModals"
              className="btn-secondary px-4 py-2 rounded-lg text-xs sm:text-sm cursor-pointer"
            >
              {lang === "en" ? "Understood" : "Понятно"}
            </button>
          </div>
        </div>
      </div>
      <div
        id="legalModal"
        role="dialog"
        aria-modal="true"
        aria-hidden="true"
        inert
        aria-labelledby="legalModalTitle"
        className="overlay-fade fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <div className="modal-scale w-full max-w-md surface-panel rounded-xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-code text-xs text-[#94A3B8]">
              {lang === "en" ? "Documentation" : "Документация"}
            </span>
            <button
              type="button"
              data-click="closeAllModals"
              aria-label={lang === "en" ? "Close dialog" : "Закрыть окно"}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#15171E] cursor-pointer"
              data-gs-tip={lang === "en" ? "Close dialog (Esc)" : "Закрыть окно (Esc)"}
            >
              ✕
            </button>
          </div>
          <h3 id="legalModalTitle" className="text-lg font-semibold text-[#F8FAFC]">
            {lang === "en" ? "Legal information" : "Правовая информация"}
          </h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            {lang === "en"
              ? "Contractor details are listed in the footer. Current versions of the legal documents will be published after final approval."
              : "Реквизиты исполнителя указаны в подвале сайта. Актуальные версии правовых документов будут опубликованы после их окончательного согласования."}
          </p>
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              data-click="closeAllModals"
              className="btn-secondary px-4 py-2 rounded-lg text-xs sm:text-sm cursor-pointer"
            >
              {lang === "en" ? "Close" : "Закрыть"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
