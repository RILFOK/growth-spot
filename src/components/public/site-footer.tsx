import type { Locale } from "@/shared/locales";
import type { Profile } from "@/server/content/profile";
export function SiteFooter({ lang, profile }: { lang: Locale; profile: Profile }) {
  return (
    <footer
      id="information"
      aria-label={lang === "en" ? "About Growth Spot" : "Информация о Growth Spot"}
      className="relative border-t border-[var(--border-subtle)]"
    >
      <div aria-hidden="true" className="footer-topline absolute top-0 inset-x-0 h-px pointer-events-none" />
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pb-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 py-8 lg:py-10 border-b border-[var(--border-subtle)]">
          <div className="lg:col-span-7 rounded-xl border border-[var(--border-subtle)] bg-[#0F1014] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <h3 className="font-mono-code text-[11px] uppercase tracking-wider text-[#EF4444]">
                {lang === "en" ? "Contractor details" : "Реквизиты исполнителя"}
              </h3>
              <span className="font-mono-code text-[10px] text-[#64748B]">
                {lang === "en" ? "Russia · Sole proprietor" : "РФ · ИП"}
              </span>
            </div>
            <p className="text-base font-semibold text-[#F8FAFC]">
              {lang === "en" ? "Individual entrepreneur" : "Индивидуальный предприниматель"}
              <br />
              {profile.fullName}
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="space-y-1">
                <dt className="text-[#64748B] font-mono-code text-[11px]">
                  {lang === "en" ? "INN (Tax ID)" : "ИНН"}
                </dt>
                <dd className="font-mono-code text-[#F8FAFC] select-all">{profile.taxId}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-[#64748B] font-mono-code text-[11px]">
                  {lang === "en" ? "OGRNIP" : "ОГРНИП"}
                </dt>
                <dd className="font-mono-code text-[#F8FAFC] select-all">{profile.registration}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-[#64748B] font-mono-code text-[11px]">
                  {lang === "en" ? "Registration date" : "Дата регистрации"}
                </dt>
                <dd className="text-[#F8FAFC]">{profile.date}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-[#64748B] font-mono-code text-[11px]">
                  {lang === "en" ? "Primary OKVED" : "Основной ОКВЭД"}
                </dt>
                <dd className="text-[#F8FAFC]">
                  {lang === "en"
                    ? "62.01 — Computer software development"
                    : "62.01 — Разработка компьютерного ПО"}
                </dd>
              </div>
            </dl>
            <a
              href={"/" + lang + "/legal/requisites/"}
              className="footer-link inline-flex items-center gap-2 text-xs font-mono-code"
            >
              {lang === "en" ? "Public registration details " : "Публичные реквизиты "}
              <span aria-hidden="true" className="text-[#EF4444]">
                ↗
              </span>
            </a>
          </div>
          <div className="lg:col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[#0F1014] p-5 sm:p-6 space-y-4">
            <div className="pb-3 border-b border-[var(--border-subtle)]">
              <h3 className="font-mono-code text-[11px] uppercase tracking-wider text-[#EF4444]">
                {lang === "en" ? "Contact the studio" : "Связь со студией"}
              </h3>
            </div>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[#64748B] text-xs">{lang === "en" ? "New projects" : "Новые проекты"}</dt>
                <dd>
                  <a href="mailto:hello@growth-spot.ru" className="footer-link font-mono-code break-all">
                    hello@growth-spot.ru
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#64748B] text-xs">
                  {lang === "en" ? "Documents and support" : "Документы и поддержка"}
                </dt>
                <dd>
                  <a href="mailto:hello@growth-spot.ru" className="footer-link font-mono-code break-all">
                    hello@growth-spot.ru
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#64748B] text-xs">Telegram</dt>
                <dd>
                  <a
                    href="https://t.me/growth_spot_ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link font-mono-code"
                  >
                    {"@growth_spot_ru "}
                    <span aria-hidden="true" className="text-[#EF4444]">
                      ↗
                    </span>
                  </a>
                </dd>
              </div>
            </dl>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {lang === "en"
                ? "Project discussions, document exchange and client collaboration take place remotely."
                : "Обсуждение проектов, обмен документами и взаимодействие с заказчиками — дистанционно."}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9 lg:gap-10 py-10 lg:py-12 border-b border-[var(--border-subtle)]">
          <div className="min-w-0 space-y-4">
            <h3 className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#F8FAFC]">
              <span className="text-[#EF4444]">01</span>
              {lang === "en" ? "Navigation" : "Навигация"}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
              <li>
                <a href="#top" className="footer-link">
                  {lang === "en" ? "Home" : "Главная"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Services" : "Услуги"}
                </a>
              </li>
              <li>
                <a href="#projects" className="footer-link">
                  {lang === "en" ? "Demo projects" : "Демонстрационные проекты"}
                </a>
              </li>
              <li>
                <a href="#approach" className="footer-link">
                  {lang === "en" ? "Engineering approach" : "Инженерный подход"}
                </a>
              </li>
              <li>
                <a href="#process" className="footer-link">
                  {lang === "en" ? "Collaboration process" : "Процесс сотрудничества"}
                </a>
              </li>
              <li>
                <a href="#about" className="footer-link">
                  {lang === "en" ? "About" : "О студии"}
                </a>
              </li>
              <li>
                <a href="#faq" className="footer-link">
                  {lang === "en" ? "Questions and answers" : "Вопросы и ответы"}
                </a>
              </li>
              <li>
                <a href="#contacts" className="footer-link">
                  {lang === "en" ? "Contact" : "Контакты"}
                </a>
              </li>
            </ul>
          </div>
          <div className="min-w-0 space-y-4">
            <h3 className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#F8FAFC]">
              <span className="text-[#EF4444]">02</span>
              {lang === "en" ? "Service areas" : "Направления"}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Web development" : "Разработка сайтов"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Online stores and catalogues" : "Интернет-магазины и каталоги"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Design and redesign" : "Дизайн и редизайн"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Responsive interfaces" : "Адаптивные интерфейсы"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Web systems and client portals" : "Веб-системы и личные кабинеты"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "CRM, API and integrations" : "CRM, API и интеграции"}
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link">
                  {lang === "en" ? "Business process automation" : "Автоматизация бизнес-процессов"}
                </a>
              </li>
            </ul>
          </div>
          <div className="min-w-0 space-y-4">
            <h3 className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#F8FAFC]">
              <span className="text-[#EF4444]">03</span>
              {lang === "en" ? "For clients" : "Заказчикам"}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
              <li>
                <a href="#contacts" className="footer-link">
                  {lang === "en" ? "Discuss a project" : "Обсудить проект"}
                </a>
              </li>
              <li>
                <a href="#process" className="footer-link">
                  {lang === "en" ? "Project stages" : "Этапы работы"}
                </a>
              </li>
              <li>
                <a href="#faq" className="footer-link">
                  {lang === "en" ? "Terms of collaboration" : "Условия сотрудничества"}
                </a>
              </li>
              <li>
                <a href={"/" + lang + "/legal/payment/"} className="footer-link">
                  {lang === "en" ? "Payment and refunds" : "Оплата и возврат"}
                </a>
              </li>
              <li>
                <a href="#faq" className="footer-link">
                  {lang === "en" ? "Support and development" : "Поддержка и развитие"}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link text-left cursor-pointer"
                  aria-haspopup="dialog"
                  aria-controls="cabinetModal"
                  data-click="openModal"
                >
                  {lang === "en" ? "Client portal " : "Личный кабинет "}
                  <span aria-hidden="true" className="text-[#EF4444]">
                    ↗
                  </span>
                </button>
              </li>
            </ul>
          </div>
          <div className="min-w-0 space-y-4">
            <h3 className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#F8FAFC]">
              <span className="text-[#EF4444]">04</span>
              {lang === "en" ? "Documents" : "Документы"}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
              <li>
                <a href={"/" + lang + "/legal/offer/"} className="footer-link">
                  {lang === "en" ? "Public offer" : "Публичная оферта"}
                </a>
              </li>
              <li>
                <a href={"/" + lang + "/legal/privacy/"} className="footer-link">
                  {lang === "en"
                    ? "Personal data processing policy"
                    : "Политика обработки персональных данных"}
                </a>
              </li>
              <li>
                <a href={"/" + lang + "/legal/consent/"} className="footer-link">
                  {lang === "en" ? "Data processing consent" : "Согласие на обработку данных"}
                </a>
              </li>
              <li>
                <a href={"/" + lang + "/legal/payment/"} className="footer-link">
                  {lang === "en" ? "Payment and refund terms" : "Условия оплаты и возврата"}
                </a>
              </li>
              <li>
                <a href={"/" + lang + "/legal/cookies/"} className="footer-link">
                  {lang === "en" ? "Cookies and analytics" : "Cookie и аналитика"}
                </a>
              </li>
              <li>
                <a href={"/" + lang + "/legal/requisites/"} className="footer-link">
                  {lang === "en" ? "Public registration details" : "Публичные реквизиты"}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#64748B]">
          <span>© 2026 Growth Spot</span>
          <p className="text-[#94A3B8]">
            {lang === "en"
              ? "Terms and scope are agreed individually for each project."
              : "Условия и состав работ согласовываются индивидуально для каждого проекта."}
          </p>
          <div
            role="group"
            aria-label={lang === "en" ? "Interface language" : "Язык интерфейса"}
            className="flex items-center gap-3 flex-wrap font-mono-code"
          >
            <span>{lang === "en" ? "Language:" : "Язык:"}</span>
            <button
              type="button"
              id="footer-lang-ru"
              aria-pressed={lang === "ru"}
              data-gs-tip={lang === "en" ? "Russian" : "Русский язык"}
              data-gs-lang="ru"
              className={
                "px-2 py-1 rounded border cursor-pointer " +
                (lang === "ru"
                  ? "bg-[#15171E] text-[#F8FAFC] border-[var(--border-strong)]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] border-transparent")
              }
            >
              RU
            </button>
            <button
              type="button"
              id="footer-lang-en"
              aria-pressed={lang === "en"}
              data-gs-tip={lang === "en" ? "English" : "Английский язык"}
              data-gs-lang="en"
              className={
                "px-2 py-1 rounded border cursor-pointer " +
                (lang === "en"
                  ? "bg-[#15171E] text-[#F8FAFC] border-[var(--border-strong)]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] border-transparent")
              }
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
