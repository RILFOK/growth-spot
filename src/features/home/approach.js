export function initApproach({ gsT }) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const approachData = {
    arch: {
      index: "01 / 04",
      code: "STANDARD // 01. ARCHITECTURE",
      title: gsT("Модульная архитектура"),
      summary: gsT(
        "Разделяем интерфейс, серверную логику и базу данных. Новые разделы, личный кабинет или интеграции подключаются как отдельные модули.",
      ),
      svg: `
          <svg viewBox="0 0 460 64" class="w-full h-full max-w-[440px]" fill="none" aria-hidden="true">
            <rect x="6" y="14" width="110" height="36" rx="5" fill="#121318" stroke="#EF4444" stroke-opacity="0.7" />
            <text x="61" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">UI / Client</text>
            <text x="61" y="42" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">Next.js · React</text>
            <path d="M116 32 H175" stroke="#EF4444" stroke-width="1.3" stroke-dasharray="3 3" />
            <polygon points="175,29 181,32 175,35" fill="#EF4444" />
            <rect x="181" y="14" width="104" height="36" rx="5" fill="#121318" stroke="rgba(248,250,252,0.2)" />
            <text x="233" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">API Layer</text>
            <text x="233" y="42" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">Node · Logic</text>
            <path d="M285 32 H344" stroke="rgba(248,250,252,0.3)" stroke-width="1.3" />
            <polygon points="344,29 350,32 344,35" fill="#94A3B8" />
            <rect x="350" y="14" width="104" height="36" rx="5" fill="#121318" stroke="rgba(248,250,252,0.2)" />
            <text x="402" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">PostgreSQL</text>
            <text x="402" y="42" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">Prisma ORM</text>
          </svg>
        `,
      tech: [
        gsT("Компоненты на Next.js и TypeScript"),
        gsT("Типизированная модель данных с Prisma"),
        gsT("Изолированные адаптеры для внешних API"),
      ],
      biz: [
        gsT("Возможность поэтапного развития продукта"),
        gsT("Понятная структура кода для дальнейшего сопровождения"),
        gsT("Независимость от ограничений конструкторов"),
      ],
      note: gsT("Стандарты: Разделение слоёв · Масштабируемость"),
    },
    perf: {
      index: "02 / 04",
      code: "STANDARD // 02. INTERFACE & SPEED",
      title: gsT("Адаптивная сетка и оптимизация загрузки"),
      summary: gsT(
        "Проектируем интерфейсы под мобильные и десктопные сценарии, сжимаем графику и отсекаем лишние скрипты для быстрого отклика страниц.",
      ),
      svg: `
          <svg viewBox="0 0 460 64" class="w-full h-full max-w-[440px]" fill="none" aria-hidden="true">
            <rect x="24" y="10" width="96" height="44" rx="4" fill="#121318" stroke="rgba(248,250,252,0.24)" />
            <line x1="24" y1="19" x2="120" y2="19" stroke="rgba(248,250,252,0.14)" />
            <rect x="32" y="25" width="44" height="20" rx="2" fill="#1D202A" />
            <rect x="82" y="25" width="30" height="20" rx="2" fill="#EF4444" fill-opacity="0.2" stroke="#EF4444" stroke-opacity="0.5" />
            <rect x="142" y="16" width="28" height="38" rx="4" fill="#121318" stroke="#EF4444" stroke-opacity="0.7" />
            <rect x="147" y="22" width="18" height="12" rx="1.5" fill="#EF4444" fill-opacity="0.35" />
            <line x1="147" y1="39" x2="165" y2="39" stroke="#94A3B8" stroke-width="1.5" />
            <line x1="147" y1="44" x2="160" y2="44" stroke="#64748B" stroke-width="1.5" />
            <line x1="205" y1="16" x2="205" y2="48" stroke="rgba(248,250,252,0.12)" />
            <text x="225" y="25" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">ASSETS / WEB-P</text>
            <rect x="225" y="31" width="205" height="6" rx="3" fill="#15171E" />
            <rect x="225" y="31" width="168" height="6" rx="3" fill="#EF4444" />
            <text x="225" y="48" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="8">SSR · Lazy Load · Clean DOM</text>
          </svg>
        `,
      tech: [
        gsT("Адаптация от 360px до широких мониторов"),
        gsT("Оптимизация изображений, шрифтов и бандла"),
        gsT("Семантическая разметка под индексацию"),
      ],
      biz: [
        gsT("Удобная работа клиентов со смартфонов"),
        gsT("Быстрое открытие страниц при слабой сети"),
        gsT("Готовность структуры к SEO-продвижению"),
      ],
      note: gsT("Стандарты: Адаптивность · Оптимизация ресурсов"),
    },
    sec: {
      index: "03 / 04",
      code: "STANDARD // 03. ACCESS & SCOPE",
      title: gsT("Ролевой доступ и фиксированный объём задач"),
      summary: gsT(
        "Настраиваем разграничение прав сотрудников и валидацию данных. Состав страниц, функций и интеграций утверждаем до старта программирования.",
      ),
      svg: `
          <svg viewBox="0 0 460 64" class="w-full h-full max-w-[440px]" fill="none" aria-hidden="true">
            <rect x="16" y="14" width="96" height="36" rx="5" fill="#121318" stroke="#EF4444" stroke-opacity="0.75" />
            <text x="64" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">RBAC AUTH</text>
            <text x="64" y="41" fill="#EF4444" font-family="JetBrains Mono, monospace" font-size="8" text-anchor="middle">JWT / Session</text>
            <path d="M112 32 H152 M152 16 V48 M152 16 H178 M152 32 H178 M152 48 H178" stroke="rgba(248,250,252,0.28)" stroke-width="1.2" />
            <rect x="178" y="8" width="115" height="15" rx="3" fill="#15171E" stroke="rgba(248,250,252,0.16)" />
            <text x="235" y="18" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8" text-anchor="middle">Admin: Full Access</text>
            <rect x="178" y="25" width="115" height="15" rx="3" fill="#121318" stroke="rgba(248,250,252,0.12)" />
            <text x="235" y="35" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8" text-anchor="middle">Manager: Orders</text>
            <rect x="178" y="42" width="115" height="15" rx="3" fill="#121318" stroke="rgba(248,250,252,0.12)" />
            <text x="235" y="52" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="8" text-anchor="middle">Client: Cabinet</text>
            <rect x="318" y="14" width="126" height="36" rx="5" fill="#121318" stroke="rgba(248,250,252,0.2)" />
            <text x="381" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">FIXED SCOPE</text>
            <text x="381" y="41" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">${gsT("ТЗ и этапы согласованы")}</text>
          </svg>
        `,
      tech: [
        gsT("Разделение прав (RBAC) в админке и ЛК"),
        gsT("Серверная проверка форм и запросов API"),
        gsT("Изоляция ключей и настроек в .env"),
      ],
      biz: [
        gsT("Сотрудники видят только свой уровень данных"),
        gsT("Прозрачный бюджет и объём до начала работ"),
        gsT("Никаких лишних модулей и скрытых доплат"),
      ],
      note: gsT("Стандарты: Контроль доступа · Согласованный объём"),
    },
    qa: {
      index: "04 / 04",
      code: "STANDARD // 04. QA & HANDOVER",
      title: gsT("Проверка сценариев и передача проекта"),
      summary: gsT(
        "Тестируем формы, адаптивность и интеграции перед запуском. Передаём чистый Git-репозиторий, доступы и техническую документацию.",
      ),
      svg: `
          <svg viewBox="0 0 460 64" class="w-full h-full max-w-[440px]" fill="none" aria-hidden="true">
            <rect x="14" y="14" width="98" height="36" rx="5" fill="#121318" stroke="rgba(248,250,252,0.2)" />
            <circle cx="30" cy="32" r="5" fill="#EF4444" fill-opacity="0.2" stroke="#EF4444" />
            <path d="M28 32 L29.5 33.5 L32.5 30.5" stroke="#EF4444" stroke-width="1.2" stroke-linecap="round" />
            <text x="68" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">QA CHECK</text>
            <text x="68" y="41" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">Forms &amp; UI</text>
            <path d="M112 32 H168" stroke="#EF4444" stroke-width="1.3" />
            <polygon points="168,29 174,32 168,35" fill="#EF4444" />
            <rect x="174" y="14" width="104" height="36" rx="5" fill="#121318" stroke="#EF4444" stroke-opacity="0.65" />
            <text x="226" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">GIT + DOCKER</text>
            <text x="226" y="41" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">Clean Repo</text>
            <path d="M278 32 H334" stroke="rgba(248,250,252,0.3)" stroke-width="1.3" />
            <polygon points="334,29 340,32 334,35" fill="#94A3B8" />
            <rect x="340" y="14" width="106" height="36" rx="5" fill="#121318" stroke="rgba(248,250,252,0.2)" />
            <text x="393" y="30" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">DOCS &amp; KEYS</text>
            <text x="393" y="41" fill="#94A3B8" font-family="Inter, sans-serif" font-size="8" text-anchor="middle">${gsT("Передача прав")}</text>
          </svg>
        `,
      tech: [
        gsT("Тестирование форм, API и кроссбраузерности"),
        gsT("Передача кода в Git и настройка окружения"),
        gsT("Инструкция по запуску и структуре проекта"),
      ],
      biz: [
        gsT("Передача исходного кода, согласованных прав и доступов"),
        gsT("Упрощённая передача проекта специалистам"),
        gsT("Снижение технических рисков при запуске"),
      ],
      note: gsT("Стандарты: Контроль качества · Техническая документация"),
    },
  };

  const approachKeys = ["arch", "perf", "sec", "qa"];
  let activeKey = "arch";
  let switchTimer = null;

  function selectApproach(key) {
    if (!approachData[key]) return;

    if (key === activeKey) return;
    activeKey = key;
    const data = approachData[key];

    approachKeys.forEach((k) => {
      const btn = document.getElementById("app-btn-" + k);
      if (!btn) return;
      const isSelected = k === key;
      btn.setAttribute("aria-pressed", String(isSelected));
      const tag = btn.querySelector("span:first-child");
      if (tag) {
        tag.classList.toggle("text-[#EF4444]", isSelected);
        tag.classList.toggle("text-[#94A3B8]", !isSelected);
      }
    });

    const body = document.getElementById("inspectorBody");
    if (!prefersReducedMotion) body.classList.add("is-switching");
    clearTimeout(switchTimer);

    const renderSelection = () => {
      document.getElementById("inspectorCode").textContent = data.code;
      document.getElementById("inspectorSvgWrap").innerHTML = data.svg;
      document.getElementById("inspectorTitle").textContent = data.title;
      document.getElementById("inspectorSummary").textContent = data.summary;
      document.getElementById("inspectorFooterNote").textContent = data.note;
      document.getElementById("inspectorCounter").textContent = data.index;

      document.getElementById("inspectorTechList").innerHTML = data.tech
        .map(
          (item) =>
            `<li class="flex items-start gap-2"><span class="text-[#EF4444]">•</span><span>${item}</span></li>`,
        )
        .join("");

      document.getElementById("inspectorBizList").innerHTML = data.biz
        .map(
          (item) =>
            `<li class="flex items-start gap-2"><span class="text-[#64748B]">→</span><span>${item}</span></li>`,
        )
        .join("");

      body.classList.remove("is-switching");
    };
    if (prefersReducedMotion) renderSelection();
    else switchTimer = setTimeout(renderSelection, 140);
  }

  function cycleApproach(dir) {
    const idx = approachKeys.indexOf(activeKey);
    const next = (idx + dir + approachKeys.length) % approachKeys.length;
    selectApproach(approachKeys[next]);
  }

  // Прокрутка влияет только на визуальное складывание, не на выбранное направление.
  const section = document.getElementById("approach");
  const stackTabs = Array.from(section.querySelectorAll(".stack-tab"));
  stackTabs.forEach((tab) => tab.addEventListener("click", () => selectApproach(tab.dataset.key)));
  section.querySelectorAll("[data-approach-cycle]").forEach((btn) => {
    btn.addEventListener("click", () => cycleApproach(Number(btn.dataset.approachCycle)));
  });
  let ticking = false;

  function updateStackState() {
    ticking = false;

    if (prefersReducedMotion || window.innerWidth < 1024) {
      stackTabs.forEach((tab) => tab.classList.remove("is-covered"));
      return;
    }

    const bounds = section.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
    const rects = stackTabs.map((tab) => tab.getBoundingClientRect());
    stackTabs.forEach((tab, idx) => {
      const next = rects[idx + 1];
      tab.classList.toggle("is-covered", Boolean(next && next.top <= rects[idx].top + 18));
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateStackState);
        ticking = true;
      }
    },
    { passive: true },
  );

  window.addEventListener(
    "resize",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateStackState);
        ticking = true;
      }
    },
    { passive: true },
  );

  updateStackState();
}
