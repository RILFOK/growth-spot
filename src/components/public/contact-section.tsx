import { DirectContacts } from "./direct-contacts";
import type { Locale } from "@/shared/locales";
import type { Profile } from "@/server/content/profile";
export function ContactSection({ lang, profile }: { lang: Locale; profile: Profile }) {
  return (
    <section
      id="contacts"
      data-spy-section="contacts"
      className="contacts-grid-bg border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div id="contactsGridSpot" className="hero-grid-spotlight" aria-hidden="true" />
      <div id="gsCopyStatus" className="sr-only" role="status" aria-live="polite" />
      <div className="contacts-content max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0F1014] border border-[var(--border-subtle)]">
                <span className="relative flex h-2 w-2">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4444]" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF4444]" />
                </span>
                <span className="font-mono-code text-[11px] text-[#F8FAFC] uppercase tracking-wider">
                  {lang === "en" ? "Contact · Project start" : "Контакты · Старт проекта"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#F8FAFC] tracking-tight leading-[1.12]">
                {lang === "en" ? "Let's launch your digital product" : "Запустим ваш цифровой продукт"}
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {lang === "en"
                  ? "Leave your contact details and a short description of your needs. We will clarify the requirements and propose a clear solution architecture."
                  : "Оставьте контакт и пару строк о задаче — разберём вводные, уточним требования и предложим понятную архитектуру решения."}
              </p>
            </div>
            <div className="space-y-4">
              <DirectContacts lang={lang} />
              <div className="surface-panel rounded-xl p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#15171E] border border-[var(--border-strong)] flex items-center justify-center font-mono-code text-xs font-semibold text-[#EF4444] shrink-0">
                      {lang === "en" ? "OV" : "ОВ"}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">{profile.name}</div>
                      <div className="font-mono-code text-[11px] text-[#94A3B8]">
                        {lang === "en"
                          ? "Founder · Full-stack developer"
                          : "Основатель · Fullstack-разработчик"}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-code text-[10px] text-[#94A3B8] px-2 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)] shrink-0">
                    Direct
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {lang === "en"
                    ? "I personally review each inquiry and handle development without intermediaries — from discussing the idea to launch."
                    : "Лично изучаю каждое обращение и веду разработку без посредников — от обсуждения идеи до запуска проекта."}
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 surface-panel rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="px-6 py-3.5 border-b border-[var(--border-subtle)] bg-[#15171E] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  id="terminalStatusDot"
                  className="w-2 h-2 rounded-full bg-[#64748B] transition-colors"
                />
                <span className="font-mono-code text-xs text-[#F8FAFC] uppercase tracking-wider">
                  {lang === "en" ? "Development inquiry" : "Запрос на разработку"}
                </span>
              </div>
              <span id="terminalTelemetry" className="font-mono-code text-[11px] text-[#64748B]">
                {lang === "en"
                  ? "STATUS // Complete required fields"
                  : "STATUS // Заполните обязательные поля"}
              </span>
            </div>
            <form
              id="quickContactForm"
              noValidate
              data-submit="handleQuickSubmit"
              className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between"
              method="post"
              action="/api/public/contact/"
              encType="multipart/form-data"
            >
              <input type="hidden" id="directionInput" name="direction" defaultValue="" />
              <input type="hidden" id="detectedChannelInput" name="detectedChannel" defaultValue="" />
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#94A3B8]">
                      {lang === "en" ? "Service area" : "Направление"}
                    </span>
                    <span className="font-mono-code text-[10px] text-[#64748B]">
                      {lang === "en" ? "Optional" : "Необязательно"}
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    role="group"
                    aria-label={lang === "en" ? "Development area" : "Направление разработки"}
                  >
                    <button
                      type="button"
                      data-click="toggleDirection"
                      aria-pressed="false"
                      className="dir-card rounded-lg px-3 py-2.5 cursor-pointer"
                    >
                      <span className="dir-code block font-mono-code text-[10px] text-[#64748B] mb-0.5">
                        01 // WEB
                      </span>
                      <span className="block text-xs font-medium text-[#F8FAFC]">
                        {lang === "en" ? "Website" : "Сайт"}
                      </span>
                    </button>
                    <button
                      type="button"
                      data-click="toggleDirection2"
                      aria-pressed="false"
                      className="dir-card rounded-lg px-3 py-2.5 cursor-pointer"
                    >
                      <span className="dir-code block font-mono-code text-[10px] text-[#64748B] mb-0.5">
                        02 // UI/UX
                      </span>
                      <span className="block text-xs font-medium text-[#F8FAFC]">
                        {lang === "en" ? "Design" : "Дизайн"}
                      </span>
                    </button>
                    <button
                      type="button"
                      data-click="toggleDirection3"
                      aria-pressed="false"
                      className="dir-card rounded-lg px-3 py-2.5 cursor-pointer"
                    >
                      <span className="dir-code block font-mono-code text-[10px] text-[#64748B] mb-0.5">
                        03 // APP
                      </span>
                      <span className="block text-xs font-medium text-[#F8FAFC]">
                        {lang === "en" ? "Web system" : "Веб-система"}
                      </span>
                    </button>
                    <button
                      type="button"
                      data-click="toggleDirection4"
                      aria-pressed="false"
                      className="dir-card rounded-lg px-3 py-2.5 cursor-pointer"
                    >
                      <span className="dir-code block font-mono-code text-[10px] text-[#64748B] mb-0.5">
                        04 // DEV
                      </span>
                      <span className="block text-xs font-medium text-[#F8FAFC]">
                        {lang === "en" ? "Improvements" : "Доработка"}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
                  <div className="sm:col-span-5">
                    <label htmlFor="contactName" className="block text-xs text-[#94A3B8] mb-1.5">
                      {lang === "en" ? "Name" : "Имя"}
                      <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      id="contactName"
                      aria-describedby="nameErrorHint"
                      aria-invalid="false"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      data-input="validateNameField"
                      placeholder={lang === "en" ? "What should we call you?" : "Как к вам обращаться"}
                      className="field-input w-full px-3.5 py-2.5 rounded-lg text-sm"
                    />
                    <div
                      id="nameErrorHint"
                      className="mt-1 font-mono-code text-[11px] text-[#EF4444] hidden"
                      role="alert"
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label htmlFor="contactValue" className="text-xs text-[#94A3B8]">
                        {lang === "en" ? "Contact details" : "Контакт для связи"}
                        <span className="text-[#EF4444]">*</span>
                      </label>
                      <span
                        id="detectedChannelBadge"
                        className="channel-pill font-mono-code text-[10px] text-[#64748B] px-2 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)]"
                      >
                        {lang === "en" ? "Auto: Telegram / Email / Phone" : "Авто: Telegram / Email / Тел."}
                      </span>
                    </div>
                    <input
                      id="contactValue"
                      aria-describedby="contactErrorHint"
                      aria-invalid="false"
                      name="contact"
                      type="text"
                      required
                      data-input="validateContactField"
                      placeholder={
                        lang === "en"
                          ? "@username, name@company.com or +7..."
                          : "@username, name@company.ru или +7..."
                      }
                      className="field-input w-full px-3.5 py-2.5 rounded-lg text-sm"
                    />
                    <div
                      id="contactErrorHint"
                      className="mt-1 font-mono-code text-[11px] text-[#EF4444] hidden"
                      role="alert"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contactTask" className="block text-xs text-[#94A3B8] mb-1.5">
                    {lang === "en" ? "Project details" : "О задаче"}
                    <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    id="contactTask"
                    aria-describedby="taskErrorHint"
                    aria-invalid="false"
                    name="task"
                    rows={3}
                    style={{ minHeight: "calc(2lh + 1.25rem + 2px)", resize: "vertical" }}
                    required
                    data-input="validateTaskField"
                    placeholder={
                      lang === "en"
                        ? "Briefly describe your idea, goal or requirements..."
                        : "Опишите в нескольких словах идею, цель или задачу..."
                    }
                    className="field-input w-full px-3.5 py-2.5 rounded-lg text-sm leading-relaxed"
                  />
                  <div
                    id="taskErrorHint"
                    className="mt-1 font-mono-code text-[11px] text-[#EF4444] hidden"
                    role="alert"
                  />
                </div>
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[#090A0D]">
                  <button
                    type="button"
                    id="extraToggleBtn"
                    data-click="toggleExtraSection"
                    aria-expanded="false"
                    aria-controls="extraSectionBody"
                    className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                    data-gs-tip={
                      lang === "en"
                        ? "Company, budget, timeline, URL and files — optional"
                        : "Компания, бюджет, сроки, ссылка и файлы — по желанию"
                    }
                  >
                    <div className="flex items-center gap-2">
                      <span
                        id="extraToggleIcon"
                        className="font-mono-code text-sm text-[#EF4444] leading-none transition-transform duration-200"
                      >
                        +
                      </span>
                      <span className="text-xs font-medium text-[#F8FAFC]">
                        {lang === "en" ? "Additional details" : "Дополнительные параметры"}
                      </span>
                      <span className="font-mono-code text-[11px] text-[#64748B] hidden sm:inline">
                        {lang === "en"
                          ? "· Company, budget, timeline, website, files"
                          : "· Компания, бюджет, сроки, сайт, файлы"}
                      </span>
                    </div>
                    <span id="extraStatusBadge" className="font-mono-code text-[10px] text-[#64748B]">
                      {lang === "en" ? "Optional" : "Опционально"}
                    </span>
                  </button>
                  <div id="extraSectionBody" className="accordion-grid" inert aria-hidden="true">
                    <div className="accordion-inner">
                      <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="extraCompany" className="block text-[11px] text-[#94A3B8] mb-1">
                              {lang === "en" ? "Company" : "Компания"}
                            </label>
                            <input
                              id="extraCompany"
                              name="company"
                              type="text"
                              data-input="updateExtraCounter"
                              placeholder={lang === "en" ? "Company name" : "Название компании"}
                              className="field-input w-full px-3 py-2 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label htmlFor="extraBudget" className="block text-[11px] text-[#94A3B8] mb-1">
                              {lang === "en" ? "Estimated budget" : "Ориентир по бюджету"}
                            </label>
                            <input
                              id="extraBudget"
                              name="budget"
                              type="text"
                              data-input="updateExtraCounter"
                              placeholder={lang === "en" ? "If already defined" : "Если уже определён"}
                              className="field-input w-full px-3 py-2 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label htmlFor="extraTimeline" className="block text-[11px] text-[#94A3B8] mb-1">
                              {lang === "en" ? "Preferred timeline" : "Желаемые сроки"}
                            </label>
                            <input
                              id="extraTimeline"
                              name="timeline"
                              type="text"
                              data-input="updateExtraCounter"
                              placeholder={
                                lang === "en" ? "For example: a specific date" : "Например: к конкретной дате"
                              }
                              className="field-input w-full px-3 py-2 rounded-lg text-xs"
                            />
                          </div>
                          <div>
                            <label htmlFor="extraSite" className="block text-[11px] text-[#94A3B8] mb-1">
                              {lang === "en" ? "Website URL" : "Ссылка на сайт"}
                            </label>
                            <input
                              id="extraSite"
                              aria-describedby="extraUrlHint"
                              aria-invalid="false"
                              name="website"
                              type="url"
                              data-input="validateUrlField"
                              placeholder={"https://example.com"}
                              className="field-input w-full px-3 py-2 rounded-lg text-xs"
                            />
                            <div
                              id="extraUrlHint"
                              className="mt-1 font-mono-code text-[10px] text-[#EF4444] hidden"
                            >
                              {lang === "en"
                                ? "Enter an address starting with http:// or https://"
                                : "Укажите адрес с http:// или https://"}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label htmlFor="extraFilesInput" className="text-[11px] text-[#94A3B8]">
                              {lang === "en"
                                ? "Files (up to 5, up to 25 MiB each)"
                                : "Файлы (до 5 шт., до 25 МиБ каждый)"}
                            </label>
                            <span className="font-mono-code text-[10px] text-[#64748B]">
                              PDF, DOCX, FIG, ZIP, PNG
                            </span>
                          </div>
                          <div
                            id="fileDropZone"
                            tabIndex={0}
                            role="button"
                            aria-label={lang === "en" ? "Attach files" : "Прикрепить файлы"}
                            data-click="openFiles"
                            data-keydown="openFiles2"
                            className="drop-zone rounded-lg px-3 py-2.5 text-center cursor-pointer"
                            data-gs-tip={
                              lang === "en"
                                ? "Up to 5 files, no more than 25 MiB each"
                                : "До 5 файлов, не более 25 МиБ каждый"
                            }
                          >
                            <input
                              id="extraFilesInput"
                              name="files"
                              type="file"
                              accept=".pdf,.docx,.fig,.zip,.png"
                              multiple
                              className="hidden"
                              data-change="handleFilesInput"
                            />
                            <span className="text-xs text-[#94A3B8]">
                              <span className="text-[#F8FAFC] underline underline-offset-4">
                                {lang === "en" ? "Choose files" : "Выбрать файлы"}
                              </span>
                              {lang === "en" ? "or drag them here" : "или перетащить сюда"}
                            </span>
                          </div>
                          <div
                            id="fileErrorHint"
                            role="alert"
                            className="font-mono-code text-[10px] text-[#EF4444] hidden"
                          />
                          <ul id="attachedFilesList" className="space-y-1 hidden" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] space-y-3">
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex items-start gap-2.5">
                      <input
                        id="consentPrivacyCheckbox"
                        name="consentPrivacy"
                        defaultValue="true"
                        aria-describedby="privacyErrorHint"
                        aria-invalid="false"
                        type="checkbox"
                        required
                        data-change="onConsentChange"
                        className="custom-check mt-0.5"
                      />
                      <label
                        htmlFor="consentPrivacyCheckbox"
                        className="text-xs text-[#94A3B8] leading-snug cursor-pointer select-none"
                      >
                        {lang === "en" ? "I give" : "Даю"}{" "}
                        <a
                          href={"/" + lang + "/legal/consent/"}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-click="stopPropagation"
                          className="text-[#F8FAFC] underline decoration-[#EF4444]/70 underline-offset-4 hover:text-[#EF4444] transition-colors"
                        >
                          {lang === "en"
                            ? "consent to personal data processing"
                            : "согласие на обработку персональных данных"}
                        </a>
                        {lang === "en" ? " in accordance with the " : " в соответствии с "}
                        <a
                          href={"/" + lang + "/legal/privacy/"}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-click="stopPropagation"
                          className="text-[#F8FAFC] underline decoration-[#EF4444]/70 underline-offset-4 hover:text-[#EF4444] transition-colors"
                        >
                          {lang === "en" ? "privacy policy" : "политикой конфиденциальности"}
                        </a>
                        {". "}
                        <span className="text-[#EF4444]">*</span>
                      </label>
                    </div>
                    <div
                      id="privacyErrorHint"
                      className="pl-6 font-mono-code text-[11px] text-[#EF4444] hidden"
                      role="alert"
                    >
                      {lang === "en"
                        ? "Confirm consent to personal data processing"
                        : "Подтвердите согласие на обработку персональных данных"}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2.5">
                      <input
                        id="consentOfferCheckbox"
                        name="consentOffer"
                        defaultValue="true"
                        aria-describedby="offerErrorHint"
                        aria-invalid="false"
                        type="checkbox"
                        required
                        data-change="onConsentChange2"
                        className="custom-check mt-0.5"
                      />
                      <label
                        htmlFor="consentOfferCheckbox"
                        className="text-xs text-[#94A3B8] leading-snug cursor-pointer select-none"
                      >
                        {lang === "en"
                          ? "I have read and accept the terms of the"
                          : "Ознакомлен и принимаю условия"}{" "}
                        <a
                          href={"/" + lang + "/legal/offer/"}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-click="stopPropagation"
                          className="text-[#F8FAFC] underline decoration-[#EF4444]/70 underline-offset-4 hover:text-[#EF4444] transition-colors"
                        >
                          {lang === "en" ? "public offer" : "публичной оферты"}
                        </a>
                        {". "}
                        <span className="text-[#EF4444]">*</span>
                      </label>
                    </div>
                    <div
                      id="offerErrorHint"
                      className="pl-6 font-mono-code text-[11px] text-[#EF4444] hidden"
                      role="alert"
                    >
                      {lang === "en"
                        ? "Confirm acceptance of the offer terms"
                        : "Подтвердите принятие условий оферты"}
                    </div>
                  </div>
                </div>
                <div
                  id="prototypeResultBox"
                  role="region"
                  aria-label={lang === "en" ? "Inquiry validation result" : "Результат проверки заявки"}
                  className="hidden rounded-lg border border-[#EF4444]/35 bg-[#EF4444]/10 p-3.5 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] text-[#EF4444] uppercase">
                      {lang === "en" ? "Prototype // Inquiry prepared" : "Прототип // Заявка сформирована"}
                    </span>
                    <button
                      type="button"
                      data-click="resetQuickForm"
                      className="font-mono-code text-[11px] text-[#94A3B8] hover:text-[#F8FAFC] underline cursor-pointer"
                    >
                      {lang === "en" ? "Clear" : "Очистить"}
                    </button>
                  </div>
                  <p className="text-[#F8FAFC]">
                    {lang === "en"
                      ? "The backend is not connected yet. Prepared data:"
                      : "Серверная часть ещё не подключена. Сформированный пакет данных:"}
                  </p>
                  <div
                    id="prototypeSummaryList"
                    style={{ overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}
                    className="font-mono-code text-[11px] text-[#94A3B8] bg-[#070709] border border-[var(--border-subtle)] rounded p-2.5 space-y-1"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="font-mono-code text-[11px] text-[#64748B]">
                    <span className="text-[#EF4444]">*</span>
                    {lang === "en" ? "Required fields" : "Обязательные поля"}
                  </span>
                  <button
                    type="submit"
                    className="btn-submit px-6 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{lang === "en" ? "Send inquiry" : "Отправить заявку"}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
              <p role="status" id="mailStatus" className="text-sm empty:hidden" />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
