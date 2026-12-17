import type { Locale } from "@/shared/locales";
export function SiteHeader({ lang }: { lang: Locale }) {
  return (
    <>
      <div id="topScrollTrack" aria-hidden="true">
        <div id="topScrollBar" />
      </div>
      <aside
        aria-label={lang === "en" ? "Section navigation scale" : "Шкала навигации по секциям"}
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        <a
          href="#top"
          data-hud="top"
          className="hud-item active flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "00 · Home" : "00 · Главная"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "00 · Home" : "00 · Главная"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#services"
          data-hud="services"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "01 · Services" : "01 · Услуги"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "01 · Services" : "01 · Услуги"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#projects"
          data-hud="projects"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "02 · Projects" : "02 · Проекты"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "02 · Projects" : "02 · Проекты"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#approach"
          data-hud="approach"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "03 · Approach" : "03 · Подход"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "03 · Approach" : "03 · Подход"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#process"
          data-hud="process"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "04 · Process" : "04 · Процесс"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "04 · Process" : "04 · Процесс"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#about"
          data-hud="about"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "05 · About" : "05 · О студии"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "05 · About" : "05 · О студии"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#faq"
          data-hud="faq"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={"06 · FAQ"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            06 · FAQ
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
        <a
          href="#contacts"
          data-hud="contacts"
          className="hud-item flex items-center gap-2.5 py-0.5 cursor-pointer"
          aria-label={lang === "en" ? "07 · Contact" : "07 · Контакты"}
        >
          <span className="hud-label font-mono-code text-[10px] text-[#F8FAFC] bg-[#0F1014]/95 border border-[var(--border-subtle)] px-2 py-0.5 rounded shadow-lg">
            {lang === "en" ? "07 · Contact" : "07 · Контакты"}
          </span>
          <span className="hud-tick w-3 h-[2px] bg-white/25 rounded-full" />
        </a>
      </aside>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#070709]/85 backdrop-blur-xl">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0 py-1 group">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4444] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF4444]" />
            </span>
            <span className="font-semibold tracking-[0.16em] text-sm text-[#F8FAFC] uppercase">
              Growth <span className="text-[#94A3B8] font-normal">Spot</span>
            </span>
          </a>
          <nav
            aria-label={lang === "en" ? "Main navigation" : "Основная навигация"}
            className="hidden xl:flex items-center gap-4 min-[1440px]:gap-7 text-sm text-[#94A3B8]"
          >
            <a
              href="#top"
              data-spy="top"
              className="nav-spy active hover:text-[#F8FAFC] transition-colors py-1"
            >
              {lang === "en" ? "Home" : "Главная"}
            </a>
            <a
              href="#services"
              data-spy="services"
              className="nav-spy hover:text-[#F8FAFC] transition-colors py-1"
            >
              {lang === "en" ? "Services" : "Услуги"}
            </a>
            <a
              href="#projects"
              data-spy="projects"
              className="nav-spy hover:text-[#F8FAFC] transition-colors py-1"
            >
              {lang === "en" ? "Projects" : "Проекты"}
            </a>
            <a
              href="#approach"
              data-spy="approach"
              aria-label={lang === "en" ? "Engineering approach" : "Инженерный подход"}
              className="nav-spy hover:text-[#F8FAFC] transition-colors py-1 whitespace-nowrap"
            >
              <span className="min-[1440px]:hidden">{lang === "en" ? "Approach" : "Подход"}</span>
              <span className="hidden min-[1440px]:inline">
                {lang === "en" ? "Engineering approach" : "Инженерный подход"}
              </span>
            </a>
            <a
              href="#process"
              data-spy="process"
              className="nav-spy hover:text-[#F8FAFC] transition-colors py-1"
            >
              {lang === "en" ? "Process" : "Процесс"}
            </a>
            <a href="#about" data-spy="about" className="nav-spy hover:text-[#F8FAFC] transition-colors py-1">
              {lang === "en" ? "About" : "О студии"}
            </a>
            <a href="#faq" data-spy="faq" className="nav-spy hover:text-[#F8FAFC] transition-colors py-1">
              FAQ
            </a>
            <a
              href="#contacts"
              data-spy="contacts"
              className="nav-spy hover:text-[#F8FAFC] transition-colors py-1"
            >
              {lang === "en" ? "Contact" : "Контакты"}
            </a>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              data-click="openCmdPalette"
              aria-haspopup="dialog"
              aria-controls="cmdPalette"
              aria-expanded="false"
              aria-label={lang === "en" ? "Quick navigation (Ctrl+K)" : "Быстрая навигация (Ctrl+K)"}
              data-gs-tip={lang === "en" ? "Quick navigation (Ctrl+K)" : "Быстрая навигация (Ctrl+K)"}
              className="hidden sm:inline-flex items-center justify-center shrink-0 w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[#0F1014] hover:border-[var(--border-strong)] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
            </button>
            <div className="relative shrink-0">
              <div
                role="group"
                aria-label={lang === "en" ? "Interface language" : "Язык интерфейса"}
                className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-[var(--border-subtle)] bg-[#0F1014] font-mono-code text-[11px]"
              >
                <button
                  type="button"
                  id="lang-ru"
                  aria-pressed={lang === "ru"}
                  data-gs-lang="ru"
                  className={
                    "px-1.5 py-1.5 rounded-md border cursor-pointer " +
                    (lang === "ru"
                      ? "bg-[#15171E] text-[#F8FAFC] border-[var(--border-strong)]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC] border-transparent")
                  }
                  data-gs-tip={lang === "en" ? "Russian" : "Русский язык"}
                >
                  RU
                </button>
                <button
                  type="button"
                  id="lang-en"
                  aria-pressed={lang === "en"}
                  data-gs-lang="en"
                  className={
                    "px-1.5 py-1.5 rounded-md border cursor-pointer " +
                    (lang === "en"
                      ? "bg-[#15171E] text-[#F8FAFC] border-[var(--border-strong)]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC] border-transparent")
                  }
                  data-gs-tip={lang === "en" ? "English" : "Английский язык"}
                >
                  EN
                </button>
              </div>
            </div>
            <button
              type="button"
              aria-label={lang === "en" ? "Client portal" : "Личный кабинет"}
              aria-haspopup="dialog"
              aria-controls="cabinetModal"
              data-click="openModal"
              className="btn-secondary inline-flex items-center gap-2 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-[#94A3B8]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                />
              </svg>
              <span className="hidden sm:inline whitespace-nowrap">
                {lang === "en" ? "Client portal" : "Личный кабинет"}
              </span>
            </button>
            <button
              type="button"
              id="mobileMenuToggle"
              aria-label={lang === "en" ? "Navigation menu" : "Меню навигации"}
              aria-expanded="false"
              aria-controls="mobileNav"
              data-click="toggleMobileNav"
              className="xl:hidden p-2 sm:p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[#0F1014] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              data-gs-tip={lang === "en" ? "Open or close menu" : "Открыть или закрыть меню"}
            >
              <span className="sr-only">{lang === "en" ? "Open menu" : "Открыть меню"}</span>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>
        </div>
        <div
          id="mobileNav"
          className="hidden xl:hidden border-t border-[var(--border-subtle)] bg-[#0F1014] px-4 sm:px-8 py-5"
        >
          <nav
            aria-label={lang === "en" ? "Mobile navigation" : "Мобильная навигация"}
            className="flex flex-col space-y-1 text-sm"
          >
            <button
              type="button"
              data-click="openCmdPalette"
              aria-haspopup="dialog"
              aria-controls="cmdPalette"
              aria-expanded="false"
              className="sm:hidden flex items-center gap-2 py-2.5 text-left text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)] cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              {lang === "en" ? "Site search" : "Поиск по сайту"}
            </button>
            <a
              href="#top"
              data-click="closeMobileNav"
              className="py-2.5 text-[#F8FAFC] font-medium border-b border-[var(--border-subtle)]"
            >
              {lang === "en" ? "Home" : "Главная"}
            </a>
            <a
              href="#services"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)]"
            >
              {lang === "en" ? "Services" : "Услуги"}
            </a>
            <a
              href="#projects"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)]"
            >
              {lang === "en" ? "Projects" : "Проекты"}
            </a>
            <a
              href="#approach"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)]"
            >
              {lang === "en" ? "Engineering approach" : "Инженерный подход"}
            </a>
            <a
              href="#process"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)]"
            >
              {lang === "en" ? "Process" : "Процесс"}
            </a>
            <a
              href="#about"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)]"
            >
              {lang === "en" ? "About" : "О студии"}
            </a>
            <a
              href="#faq"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC] border-b border-[var(--border-subtle)]"
            >
              FAQ
            </a>
            <a
              href="#contacts"
              data-click="closeMobileNav"
              className="py-2.5 text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              {lang === "en" ? "Contact" : "Контакты"}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
