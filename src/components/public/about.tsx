import type { Locale } from "@/shared/locales";
import type { Profile } from "@/server/content/profile";
import type { CSSProperties } from "react";
export function About({ lang, profile }: { lang: Locale; profile: Profile }) {
  return (
    <section
      id="about"
      data-spy-section="about"
      className="grain-surface border-t border-[var(--border-subtle)] py-14 lg:py-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 lg:space-y-10">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start about-reveal"
          style={{ "--delay": "0ms" } as CSSProperties}
        >
          <div className="lg:col-span-4 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#EF4444] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              <span>{lang === "en" ? "About" : "О студии"}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">Growth Spot</h2>
            <div className="font-mono-code text-[11px] text-[#64748B]">
              Design · Engineering · Web Systems
            </div>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <p id="aboutManifesto" className="text-lg sm:text-2xl font-semibold leading-snug tracking-tight">
              {lang === "en"
                ? "An independent web studio specialising in planning, design and development of digital products for businesses."
                : "Независимая веб-студия, специализирующаяся на проектировании, дизайне и разработке цифровых продуктов для бизнеса."}
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {lang === "en"
                ? "Growth Spot combines visual design and software engineering. Every project starts with understanding the client's needs, thoughtful architecture and attention to detail: from the first interaction with the interface to the underlying system logic."
                : "Growth Spot объединяет визуальный дизайн и программную инженерию. В основе каждого проекта — понимание задач заказчика, продуманная архитектура и внимание к деталям: от первого взаимодействия пользователя с интерфейсом до внутренней логики системы."}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            className="lg:col-span-5 flex flex-col justify-between gap-4 about-reveal"
            style={{ "--delay": "80ms" } as CSSProperties}
          >
            <article className="surface-panel rounded-xl p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="ping-ring absolute inline-flex h-full w-full rounded-full bg-[#EF4444]" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF4444]" />
                    </span>
                    <span className="font-mono-code text-[11px] text-[#EF4444] uppercase tracking-wider">
                      {lang === "en" ? "Founder" : "Основатель"}
                    </span>
                  </div>
                  <span className="font-mono-code text-[10px] text-[#64748B]">Direct Engineering</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">{profile.name}</h3>
                  <p className="font-mono-code text-xs text-[#94A3B8] mt-0.5">
                    {lang === "en"
                      ? "Founder of Growth Spot · Full-stack developer"
                      : "Основатель Growth Spot · Fullstack-разработчик"}
                  </p>
                </div>
                <div className="space-y-2.5 text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
                  <p>
                    {lang === "en"
                      ? "Growth Spot is my independent professional project. I currently develop the studio and carry out development myself, personally involved in every stage from requirements and planning to implementation, testing and launch."
                      : "Growth Spot — мой самостоятельный профессиональный проект. На данный момент я развиваю студию и выполняю разработку самостоятельно, лично участвуя во всех этапах работы: от обсуждения требований и проектирования до реализации, тестирования и запуска."}
                  </p>
                  <p>
                    {lang === "en"
                      ? "This approach eliminates unnecessary intermediaries, keeps a shared understanding of the work and allows direct communication with the client throughout the project."
                      : "Такой формат позволяет исключить лишних посредников, сохранять единое понимание задач и напрямую взаимодействовать с заказчиком на протяжении всего проекта."}
                  </p>
                  <p>
                    {lang === "en"
                      ? "My work is guided by transparent collaboration, sound technical decisions and responsibility for the outcome."
                      : "В своей работе я придерживаюсь принципов прозрачного сотрудничества, обоснованных технических решений и ответственного отношения к результату."}
                  </p>
                </div>
              </div>
            </article>
            <aside
              id="philosophyCard"
              className="surface-panel philosophy-box rounded-xl px-5 py-4 border-[#EF4444]/35"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 font-mono-code text-[11px] text-[#EF4444] uppercase tracking-wider">
                  <span id="philoDot" className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                  <span>{lang === "en" ? "Our philosophy" : "Наша философия"}</span>
                </div>
                <span id="philoStateBadge" className="font-mono-code text-[10px] text-[#94A3B8]">
                  {lang === "en" ? "One connected whole · 5/5" : "Единое целое · 5/5"}
                </span>
              </div>
              <p
                id="philoText"
                className="text-xs sm:text-sm font-medium text-[#F8FAFC] leading-snug transition-opacity duration-200"
              >
                {lang === "en"
                  ? "To create digital products where appearance, functionality and technical implementation work as one connected whole."
                  : "Создавать цифровые продукты, в которых внешний вид, функциональность и техническая реализация работают как единое целое."}
              </p>
            </aside>
          </div>
          <div
            className="lg:col-span-7 surface-panel rounded-xl overflow-hidden flex flex-col justify-between about-reveal"
            style={{ "--delay": "140ms" } as CSSProperties}
          >
            <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[#15171E] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs text-[#F8FAFC] uppercase tracking-wider">
                {lang === "en" ? "Growth Spot principles" : "Принципы Growth Spot"}
              </span>
              <span id="circuitStatusText" className="font-mono-code text-[11px] text-[#EF4444]">
                {lang === "en"
                  ? "● Circuit closed · Hover over node 02–05 to test a break"
                  : "● Контур замкнут · Наведите на узел 02–05 для теста обрыва"}
              </span>
            </div>
            <div
              id="principlesCircuit"
              data-mouseleave="restoreCircuit"
              className="principles-circuit relative flex-1 flex flex-col justify-between divide-y divide-[var(--border-subtle)]"
            >
              <div className="circuit-track-bg" aria-hidden="true" />
              <div id="circuitLiveBus" className="circuit-bus-live" aria-hidden="true" />
              <canvas
                id="sparkCanvas"
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                aria-hidden="true"
              />
              <div
                data-node="0"
                data-mouseenter="breakCircuitAt"
                data-click="toggleCircuitTouch"
                className="principle-node is-connected px-5 py-3.5 sm:py-4 flex items-start gap-4 flex-1 cursor-pointer"
              >
                <div className="pt-1 shrink-0 flex items-center justify-center w-4">
                  <span className="node-dot w-2.5 h-2.5 rounded-full border-2" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-[11px] text-[#EF4444]">01</span>
                    <h4 className="text-sm sm:text-[15px] font-semibold text-[#F8FAFC]">
                      {lang === "en" ? "Direct communication" : "Прямое взаимодействие"}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-snug">
                    {lang === "en"
                      ? "Communicate directly with the developer working on your project."
                      : "Общение непосредственно с разработчиком, который работает над вашим проектом."}
                  </p>
                </div>
              </div>
              <div
                data-node="1"
                data-mouseenter="breakCircuitAt2"
                data-click="toggleCircuitTouch2"
                className="principle-node is-connected px-5 py-3.5 sm:py-4 flex items-start gap-4 flex-1 cursor-pointer"
              >
                <div className="pt-1 shrink-0 flex items-center justify-center w-4">
                  <span className="node-dot w-2.5 h-2.5 rounded-full border-2" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-[11px] text-[#EF4444]">02</span>
                    <h4 className="text-sm sm:text-[15px] font-semibold text-[#F8FAFC]">
                      {lang === "en" ? "Personal responsibility" : "Персональная ответственность"}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-snug">
                    {lang === "en"
                      ? "Personal involvement at every stage of development."
                      : "Личное участие на каждом этапе разработки."}
                  </p>
                </div>
              </div>
              <div
                data-node="2"
                data-mouseenter="breakCircuitAt3"
                data-click="toggleCircuitTouch3"
                className="principle-node is-connected px-5 py-3.5 sm:py-4 flex items-start gap-4 flex-1 cursor-pointer"
              >
                <div className="pt-1 shrink-0 flex items-center justify-center w-4">
                  <span className="node-dot w-2.5 h-2.5 rounded-full border-2" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-[11px] text-[#EF4444]">03</span>
                    <h4 className="text-sm sm:text-[15px] font-semibold text-[#F8FAFC]">
                      {lang === "en" ? "Transparency" : "Прозрачность"}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-snug">
                    {lang === "en"
                      ? "Agreement on budget, timeline, features and collaboration terms."
                      : "Согласование стоимости, сроков, функциональности и условий сотрудничества."}
                  </p>
                </div>
              </div>
              <div
                data-node="3"
                data-mouseenter="breakCircuitAt4"
                data-click="toggleCircuitTouch4"
                className="principle-node is-connected px-5 py-3.5 sm:py-4 flex items-start gap-4 flex-1 cursor-pointer"
              >
                <div className="pt-1 shrink-0 flex items-center justify-center w-4">
                  <span className="node-dot w-2.5 h-2.5 rounded-full border-2" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-[11px] text-[#EF4444]">04</span>
                    <h4 className="text-sm sm:text-[15px] font-semibold text-[#F8FAFC]">
                      {lang === "en" ? "Sound technical decisions" : "Техническая обоснованность"}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-snug">
                    {lang === "en"
                      ? "Technology chosen for project requirements rather than popularity."
                      : "Выбор технологий исходя из задач проекта, а не популярности инструментов."}
                  </p>
                </div>
              </div>
              <div
                data-node="4"
                data-mouseenter="breakCircuitAt5"
                data-click="toggleCircuitTouch5"
                className="principle-node is-connected px-5 py-3.5 sm:py-4 flex items-start gap-4 flex-1 cursor-pointer"
              >
                <div className="pt-1 shrink-0 flex items-center justify-center w-4">
                  <span className="node-dot w-2.5 h-2.5 rounded-full border-2" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-[11px] text-[#EF4444]">05</span>
                    <h4 className="text-sm sm:text-[15px] font-semibold text-[#F8FAFC]">
                      {lang === "en" ? "Long-term perspective" : "Долгосрочная перспектива"}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-snug">
                    {lang === "en"
                      ? "Design with future maintenance and product development in mind."
                      : "Проектирование с учётом дальнейшего сопровождения и развития продукта."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
