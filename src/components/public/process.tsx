import type { Locale } from "@/shared/locales";
export function Process({ lang }: { lang: Locale }) {
  return (
    <section
      id="process"
      data-spy-section="process"
      className="process-scroll-track border-t border-[var(--border-subtle)] bg-[#0F1014]/35"
    >
      <div className="process-sticky-stage py-16 lg:py-12 w-full">
        <div className="process-inner max-w-[1380px] mx-auto w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono-code text-[#EF4444] uppercase tracking-wider">
                  {lang === "en" ? "Collaboration process" : "Процесс сотрудничества"}
                </span>
                <span
                  id="processPinBadge"
                  className="process-pin-only hidden lg:inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[#94A3B8] px-2 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                  <span id="processActiveLabel">{lang === "en" ? "Stage 01 of 07" : "Этап 01 из 07"}</span>
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
                {lang === "en" ? "Seven sequential stages" : "Семь последовательных этапов работы"}
              </h2>
            </div>
            <div className="lg:text-right space-y-1">
              <p className="text-sm text-[#94A3B8] max-w-md">
                {lang === "en"
                  ? "A clear workflow from the first discussion to project handover."
                  : "Понятный порядок действий от первого обсуждения до передачи готового проекта."}
              </p>
              <div className="process-pin-only hidden lg:block font-mono-code text-[11px] text-[#64748B]">
                {lang === "en"
                  ? "Scroll down to explore the stages or select a stage"
                  : "Листайте ниже для пошагового просмотра или нажмите на этап"}
              </div>
            </div>
          </div>
          <div className="mb-7 space-y-2">
            <div className="flex justify-between font-mono-code text-[11px] text-[#64748B]">
              <span>{lang === "en" ? "Project start" : "Старт проекта"}</span>
              <span id="processPercentText" className="text-[#EF4444]">
                0%
              </span>
              <span>{lang === "en" ? "Completion" : "Завершение этапов"}</span>
            </div>
            <div className="h-1.5 w-full bg-white/[0.07] rounded-full overflow-hidden">
              <div
                id="processMainBar"
                aria-hidden="true"
                className="h-full w-0 bg-gradient-to-r from-[#EF4444] to-red-400 rounded-full transition-[width] duration-100 ease-out"
              />
            </div>
          </div>
          <ol id="processGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <li
              data-step="0"
              className="step-card is-current rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 1" : "Перейти к этапу 1"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#EF4444]">
                  {lang === "en" ? "Step 01" : "Шаг 01"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Project discussion" : "Обсуждение задачи"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "We explore your project, business goals, audience and required features."
                    : "Знакомимся с проектом, целями бизнеса, аудиторией и необходимыми функциями."}
                </p>
              </div>
            </li>
            <li
              data-step="1"
              className="step-card is-upcoming rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 2" : "Перейти к этапу 2"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#94A3B8]">
                  {lang === "en" ? "Step 02" : "Шаг 02"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Requirements, budget and timeline" : "Требования, стоимость и сроки"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "We define the scope, agree on specifications, payment milestones and schedule."
                    : "Формируем структуру работ, согласовываем ТЗ, этапы оплаты и график."}
                </p>
              </div>
            </li>
            <li
              data-step="2"
              className="step-card is-upcoming rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 3" : "Перейти к этапу 3"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#94A3B8]">
                  {lang === "en" ? "Step 03" : "Шаг 03"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Planning and design" : "Проектирование и дизайн"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "We develop prototypes and page designs, then agree on the visual system."
                    : "Разрабатываем прототипы и дизайн-макеты страниц, согласовываем визуальную систему."}
                </p>
              </div>
            </li>
            <li
              data-step="3"
              className="step-card is-upcoming rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 4" : "Перейти к этапу 4"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#94A3B8]">
                  {lang === "en" ? "Step 04" : "Шаг 04"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Development" : "Разработка"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "We implement the frontend, server logic, database and integrations."
                    : "Реализуем клиентскую часть, серверную логику, базу данных и интеграции."}
                </p>
              </div>
            </li>
            <li
              data-step="4"
              className="step-card is-upcoming rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 5" : "Перейти к этапу 5"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#94A3B8]">
                  {lang === "en" ? "Step 05" : "Шаг 05"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Testing and approval" : "Тестирование и согласование"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "We test devices and browsers and implement agreed revisions."
                    : "Проверяем работу на устройствах и в браузерах, вносим согласованные правки."}
                </p>
              </div>
            </li>
            <li
              data-step="5"
              className="step-card is-upcoming rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 6" : "Перейти к этапу 6"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#94A3B8]">
                  {lang === "en" ? "Step 06" : "Шаг 06"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en" ? "Launch and handover" : "Запуск и передача проекта"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "We deploy the project to the production server, connect the domain and hand over the source code."
                    : "Переносим проект на рабочий сервер, подключаем домен и передаём исходный код."}
                </p>
              </div>
            </li>
            <li
              data-step="6"
              className="step-card is-upcoming md:col-span-2 rounded-xl p-5 flex flex-col justify-between space-y-3.5"
            >
              <button
                type="button"
                className="process-step-action"
                aria-label={lang === "en" ? "Go to stage 7" : "Перейти к этапу 7"}
                hidden
              />
              <div className="flex items-center justify-between">
                <span className="step-num font-mono-code text-xs text-[#94A3B8]">
                  {lang === "en" ? "Step 07 · Optional" : "Шаг 07 · Опционально"}
                </span>
                <span className="step-dot w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {lang === "en"
                    ? "Ongoing support by separate agreement"
                    : "Дальнейшая поддержка по отдельному соглашению"}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                  {lang === "en"
                    ? "If needed, we maintain the project after release, extend functionality, add sections and keep it up to date under agreed terms."
                    : "При необходимости сопровождаем проект после релиза: развиваем функциональность, добавляем новые разделы и поддерживаем актуальность на согласованных условиях."}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
