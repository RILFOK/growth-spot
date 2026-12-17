export function initServices({ gsT, gsNavigationMotion, gsRegisterSearchEntries }) {
  const servicesData = {
    web: {
      code: "01 // WEB DEVELOPMENT",
      tag: gsT("Структура · Конверсия · SEO"),
      title: gsT("Разработка сайтов"),
      overview: gsT(
        "Создаём быстрые, структурированные сайты, которые понятно представляют продукт, отвечают на вопросы клиентов и обеспечивают удобный приём обращений.",
      ),
      schematic: `
          <svg viewBox="0 0 420 82" class="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="6" y="6" width="408" height="70" rx="5" fill="#0F1014" stroke="rgba(248,250,252,0.1)" />
            <rect x="18" y="16" width="112" height="50" rx="4" fill="#15171E" stroke="#EF4444" stroke-opacity="0.55" />
            <text x="74" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("Главный экран")}</text>
            <text x="74" y="50" fill="#94A3B8" font-family="Inter, sans-serif" font-size="7.5" text-anchor="middle">${gsT("Оффер и сценарий")}</text>

            <path d="M130 41 H156" stroke="#EF4444" stroke-width="1.2" class="svg-stream" />
            <rect x="156" y="16" width="112" height="50" rx="4" fill="#121318" stroke="rgba(248,250,252,0.16)" />
            <text x="212" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("Каталог / Услуги")}</text>
            <text x="212" y="50" fill="#94A3B8" font-family="Inter, sans-serif" font-size="7.5" text-anchor="middle">${gsT("Фильтры и SEO")}</text>

            <path d="M268 41 H294" stroke="#EF4444" stroke-width="1.2" class="svg-stream" />
            <rect x="294" y="16" width="108" height="50" rx="4" fill="#121318" stroke="rgba(248,250,252,0.16)" />
            <text x="348" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("Заявка / CRM")}</text>
            <text x="348" y="50" fill="#EF4444" font-family="JetBrains Mono, monospace" font-size="7.5" text-anchor="middle">100% Adaptive</text>
          </svg>
        `,
      outcomes: [
        gsT("Готовый сайт с адаптацией под компьютеры, планшеты и смартфоны"),
        gsT("Чистая семантическая вёрстка и базовая техническая SEO-подготовка"),
        gsT("Передача исходного кода, доступов и инструкции по управлению"),
      ],
      items: [
        {
          code: "01.1",
          name: gsT("Корпоративные сайты и сайты услуг"),
          badge: "B2B / B2C",
          purpose: gsT(
            "Цифровое представительство компании с презентацией компетенций, кейсов и условий работы.",
          ),
          problems: gsT(
            "Систематизирует информацию о компании, усиливает доверие на переговорах и организует приём обращений.",
          ),
          capabilities: [
            gsT("Многоуровневая структура разделов и страниц услуг"),
            gsT("Формы заявок с отправкой уведомлений в почту или Telegram"),
            gsT("Админ-панель для самостоятельного обновления контента"),
          ],
          result: gsT("Структурированный сайт компании, готовый к трафику и дальнейшему масштабированию."),
        },
        {
          code: "01.2",
          name: gsT("Посадочные страницы (лендинги)"),
          badge: gsT("Запуск продукта"),
          purpose: gsT("Сфокусированная страница под конкретный продукт, услугу или рекламную кампанию."),
          problems: gsT(
            "Позволяет быстро вывести предложение на рынок и конвертировать целевой трафик в заявки.",
          ),
          capabilities: [
            gsT("Проработка логики экранов под сценарий принятия решения"),
            gsT("Интерактивные калькуляторы или подборщики параметров"),
            gsT("Подключение веб-аналитики и отслеживания целей"),
          ],
          result: gsT("Быстрая конверсионная страница с прозрачной аналитикой обращений."),
        },
        {
          code: "01.3",
          name: gsT("Каталоги продукции и витрины"),
          badge: gsT("Ассортимент"),
          purpose: gsT(
            "Навигация по линейке товаров или оборудования с техническими характеристиками без эквайринга.",
          ),
          problems: gsT("Заменяет громоздкие PDF-прайсы на удобный онлайн-поиск и подбор позиций."),
          capabilities: [
            gsT("Фильтрация и поиск по параметрам, категориям и артикулам"),
            gsT("Карточки позиций со спецификациями и кнопкой запроса расчёта"),
            gsT("Обновление номенклатуры из таблиц или учётной системы"),
          ],
          result: gsT("Управляемый онлайн-каталог, сокращающий время консультации менеджеров."),
        },
        {
          code: "01.4",
          name: gsT("Интернет-магазины"),
          badge: "E-Commerce",
          purpose: gsT("Площадка для онлайн-продаж с корзиной, оформлением заказа и онлайн-оплатой."),
          problems: gsT("Автоматизирует приём розничных и оптовых заказов без ручного выставления счетов."),
          capabilities: [
            gsT("Корзина, расчёт доставки, промокоды и быстрый заказ"),
            gsT("Подключение интернет-эквайринга и онлайн-кассы"),
            gsT("Кабинет покупателя и интерфейс обработки заказов"),
          ],
          result: gsT("Готовый канал онлайн-продаж от выбора товара до подтверждения оплаты."),
        },
      ],
    },

    design: {
      code: "02 // DESIGN & REDESIGN",
      tag: gsT("UI/UX · Прототипы · Дизайн-системы"),
      title: gsT("Дизайн и редизайн"),
      overview: gsT(
        "Проектируем понятные интерфейсы с чёткой визуальной иерархией. Убираем перегруженность и делаем работу с сайтом комфортной на любом экране.",
      ),
      schematic: `
          <svg viewBox="0 0 420 82" class="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="6" y="6" width="408" height="70" rx="5" fill="#0F1014" stroke="rgba(248,250,252,0.1)" />
            <rect x="18" y="16" width="112" height="50" rx="4" fill="#121318" stroke="rgba(248,250,252,0.18)" stroke-dasharray="3 2" />
            <text x="74" y="36" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">01. Wireframe</text>
            <text x="74" y="50" fill="#64748B" font-family="Inter, sans-serif" font-size="7.5" text-anchor="middle">${gsT("Сценарии и сетка")}</text>

            <path d="M130 41 H156" stroke="#EF4444" stroke-width="1.2" class="svg-stream" />
            <rect x="156" y="16" width="112" height="50" rx="4" fill="#15171E" stroke="#EF4444" stroke-opacity="0.6" />
            <text x="212" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("02. UI-система")}</text>
            <text x="212" y="50" fill="#94A3B8" font-family="Inter, sans-serif" font-size="7.5" text-anchor="middle">${gsT("Компоненты в Figma")}</text>

            <path d="M268 41 H294" stroke="#EF4444" stroke-width="1.2" class="svg-stream" />
            <rect x="294" y="16" width="108" height="50" rx="4" fill="#121318" stroke="rgba(248,250,252,0.16)" />
            <text x="348" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("03. Адаптив")}</text>
            <text x="348" y="50" fill="#EF4444" font-family="JetBrains Mono, monospace" font-size="7.5" text-anchor="middle">Desktop + Mobile</text>
          </svg>
        `,
      outcomes: [
        gsT("Структурированные макеты в Figma, готовые к передаче в разработку"),
        gsT("Единый UI-кит компонентов (кнопки, формы, карточки, состояния)"),
        gsT("Проработанные адаптивные версии для смартфонов и планшетов"),
      ],
      items: [
        {
          code: "02.1",
          name: gsT("Проектирование интерфейсов и прототипирование"),
          badge: gsT("UX Архитектура"),
          purpose: gsT(
            "Разработка структуры страниц, навигации и пользовательских сценариев до визуального оформления.",
          ),
          problems: gsT("Помогает выявить проблемы интерфейса до начала разработки."),
          capabilities: [
            gsT("Карта экранов и путей пользователя к целевому действию"),
            gsT("Интерактивные прототипы с проверкой логики форм и фильтров"),
            gsT("Проектирование структуры таблиц, каталогов и личных кабинетов"),
          ],
          result: gsT("Утверждённый прототип продукта с проверенной логикой каждого экрана."),
        },
        {
          code: "02.2",
          name: gsT("UI/UX-дизайн сайтов и веб-сервисов"),
          badge: gsT("Визуальная система"),
          purpose: gsT(
            "Создание целостного визуального образа продукта с учётом специфики ниши и фирменного стиля.",
          ),
          problems: gsT(
            "Формирует профессиональное восприятие бренда и выделяет продукт среди шаблонных сайтов.",
          ),
          capabilities: [
            gsT("Подбор типографики, цветовой палитры и модульной сетки"),
            gsT("Отрисовка ключевых страниц и всех состояний интерфейса"),
            gsT("Сборка библиотеки компонентов (UI-Kit) в Figma"),
          ],
          result: gsT("Полный комплект дизайн-макетов с описанием интерактивных элементов."),
        },
        {
          code: "02.3",
          name: gsT("Редизайн действующих сайтов"),
          badge: gsT("Модернизация"),
          purpose: gsT(
            "Обновление устаревшего визуала и структуры действующего сайта без потери привычных разделов.",
          ),
          problems: gsT(
            "Устраняет визуальное устаревание, путаницу в меню и низкую конверсию на современных экранах.",
          ),
          capabilities: [
            gsT("Аудит слабых мест текущего сайта и точек потери клиентов"),
            gsT("Пересборка визуальной иерархии и акцентов на ключевых услугах"),
            gsT("Обновление карточек, форм заявки и навигации"),
          ],
          result: gsT("Современный интерфейс, повышающий доверие к действующему бизнесу."),
        },
        {
          code: "02.4",
          name: gsT("Мобильная адаптация и улучшение UX"),
          badge: "Mobile First",
          purpose: gsT(
            "Оптимизация интерфейса под смартфоны и планшеты, а также упрощение сложных сценариев.",
          ),
          problems: gsT(
            "Решает проблему неудобных таблиц, мелких кнопок и длинных форм на мобильных экранах.",
          ),
          capabilities: [
            gsT("Адаптивные сетки для разрешений от 360px"),
            gsT("Удобная мобильная навигация, фильтры и формы под сенсорный ввод"),
            gsT("Сокращение лишних шагов при оформлении заявки или заказа"),
          ],
          result: gsT("Комфортная работа с сайтом со смартфона без горизонтальной прокрутки."),
        },
      ],
    },

    systems: {
      code: "03 // WEB SYSTEMS & API",
      tag: gsT("Личные кабинеты · CRM · Интеграции"),
      title: gsT("Веб-системы и интеграции"),
      overview: gsT(
        "Разрабатываем индивидуальные веб-приложения и связываем сайт с учётными, платёжными и CRM-системами для автоматизации рутинных операций.",
      ),
      schematic: `
          <svg viewBox="0 0 420 82" class="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="6" y="6" width="408" height="70" rx="5" fill="#0F1014" stroke="rgba(248,250,252,0.1)" />
            <rect x="18" y="16" width="106" height="50" rx="4" fill="#121318" stroke="rgba(248,250,252,0.18)" />
            <text x="71" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("ЛК и Админка")}</text>
            <text x="71" y="50" fill="#94A3B8" font-family="Inter, sans-serif" font-size="7.5" text-anchor="middle">${gsT("Роли RBAC")}</text>

            <path d="M124 41 H154" stroke="#EF4444" stroke-width="1.2" class="svg-stream" />
            <rect x="154" y="16" width="112" height="50" rx="4" fill="#15171E" stroke="#EF4444" stroke-opacity="0.65" />
            <text x="210" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">Backend / API</text>
            <text x="210" y="50" fill="#EF4444" font-family="JetBrains Mono, monospace" font-size="7.5" text-anchor="middle">PostgreSQL</text>

            <path d="M266 41 H296" stroke="#EF4444" stroke-width="1.2" class="svg-stream" />
            <rect x="296" y="16" width="106" height="50" rx="4" fill="#121318" stroke="rgba(248,250,252,0.18)" />
            <text x="349" y="36" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="middle">${gsT("CRM · Оплаты")}</text>
            <text x="349" y="50" fill="#94A3B8" font-family="Inter, sans-serif" font-size="7.5" text-anchor="middle">${gsT("Внешние API")}</text>
          </svg>
        `,
      outcomes: [
        gsT("Серверная архитектура с разграничением прав доступа по ролям"),
        gsT("Автоматический обмен данными между сайтом, CRM, мессенджерами и оплатами"),
        gsT("Техническая документация по API, схеме БД и развёртыванию"),
      ],
      items: [
        {
          code: "03.1",
          name: gsT("Личные кабинеты клиентов и партнёров"),
          badge: gsT("Клиентский портал"),
          purpose: gsT(
            "Защищённое рабочее пространство для клиентов или дилеров с доступом к заказам и документам.",
          ),
          problems: gsT("Снимает нагрузку с менеджеров по однотипным вопросам о статусе заказа и счетах."),
          capabilities: [
            gsT("Регистрация, авторизация и управление профилем"),
            gsT("История заказов, скачивание счетов, актов и документации"),
            gsT("Персональные условия и статусы согласования этапов"),
          ],
          result: gsT("Сервис самообслуживания, экономящий время команды и повышающий лояльность."),
        },
        {
          code: "03.2",
          name: gsT("Административные панели и внутренние порталы"),
          badge: gsT("Управление данными"),
          purpose: gsT(
            "Индивидуальные панели управления заявками, каталогом и внутренними процессами компании.",
          ),
          problems: gsT(
            "Заменяет разрозненные таблицы на единое окно, спроектированное под ваши регламенты.",
          ),
          capabilities: [
            gsT("Гибкая ролевая модель доступа (администратор, менеджер, редактор)"),
            gsT("Реестры заявок, фильтрация, выгрузка отчётов и история действий"),
            gsT("Управление справочниками и параметрами системы"),
          ],
          result: gsT("Прозрачное рабочее пространство для сотрудников с контролем прав доступа."),
        },
        {
          code: "03.3",
          name: gsT("Интеграции с CRM, платёжными и внешними API"),
          badge: gsT("Синхронизация"),
          purpose: gsT("Связывание сайта или веб-системы с используемыми в бизнесе внешними сервисами."),
          problems: gsT(
            "Сокращает необходимость ручного переноса данных и риск дублирования заявок и задержек при оплате.",
          ),
          capabilities: [
            gsT("Передача заявок и сделок в CRM и уведомления в Telegram"),
            gsT("Подключение платёжных шлюзов и онлайн-касс"),
            gsT("Обмен данными с внешними базами по REST API и Webhooks"),
          ],
          result: gsT("Единый цифровой контур без ручного переноса информации между сервисами."),
        },
        {
          code: "03.4",
          name: gsT("Автоматизация бизнес-процессов"),
          badge: gsT("Бизнес-логика"),
          purpose: gsT(
            "Перевод повторяющихся операционных сценариев в веб-инструменты: расчёты, документы, согласования.",
          ),
          problems: gsT("Снижает влияние человеческого фактора и ускоряет обработку обращений."),
          capabilities: [
            gsT("Автогенерация смет, спецификаций или PDF-документов по шаблону"),
            gsT("Маршрутизация задач между сотрудниками с контролем статусов"),
            gsT("Фоновая синхронизация каталогов и остатков"),
          ],
          result: gsT("Автоматизированный процесс с возможностью масштабирования."),
        },
      ],
    },
  };

  let currentDirKey = "web";
  let dirSwitchTimer = null;

  function selectServiceDirection(key, immediate = false, openIndex = 0) {
    if (!servicesData[key] || (key === currentDirKey && !immediate)) return;
    currentDirKey = key;

    ["web", "design", "systems"].forEach((k) => {
      const tab = document.getElementById("dir-tab-" + k);
      if (!tab) return;
      const active = k === key;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      const numSpan = tab.querySelector(".seg-num");
      if (numSpan) {
        numSpan.classList.toggle("text-[#EF4444]", active);
        numSpan.classList.toggle("text-[#94A3B8]", !active);
      }
    });

    const stage = document.getElementById("servicesWorkspace");
    stage.setAttribute("aria-labelledby", "dir-tab-" + key);
    clearTimeout(dirSwitchTimer);
    const render = () => {
      dirSwitchTimer = null;
      renderDirectionContent(key, openIndex);
      stage.classList.remove("is-switching");
    };
    if (immediate || gsNavigationMotion.matches) render();
    else {
      stage.classList.add("is-switching");
      dirSwitchTimer = setTimeout(render, 140);
    }
  }

  function renderDirectionContent(key, openIndex = 0) {
    const data = servicesData[key];
    if (!data) return;

    document.getElementById("dirCodeLabel").textContent = data.code;
    document.getElementById("dirFocusTag").textContent = data.tag;
    document.getElementById("dirTitle").textContent = data.title;
    document.getElementById("dirOverview").textContent = data.overview;
    document.getElementById("dirSchematicBox").innerHTML = data.schematic;

    const outcomesList = document.getElementById("dirOutcomesList");
    outcomesList.replaceChildren();
    data.outcomes.forEach((text) => {
      const li = document.createElement("li");
      li.className = "flex items-start gap-2";
      const dot = document.createElement("span");
      dot.className = "text-[#EF4444] shrink-0";
      dot.textContent = "→";
      const span = document.createElement("span");
      span.textContent = text;
      li.append(dot, span);
      outcomesList.appendChild(li);
    });

    const container = document.getElementById("subservicesContainer");
    container.replaceChildren();

    data.items.forEach((srv, idx) => {
      const isFirst = idx === openIndex;
      const article = document.createElement("article");
      article.className = `srv-item ${isFirst ? "is-open" : ""} px-5 py-3.5 flex-1 flex flex-col justify-center`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-expanded", String(isFirst));
      btn.setAttribute("aria-controls", `gs-service-body-${key}-${idx}`);
      btn.className = "w-full flex items-center justify-between gap-3 text-left cursor-pointer";
      btn.addEventListener("click", () => toggleSubserviceItem(article, btn));

      const leftWrap = document.createElement("div");
      leftWrap.className = "flex flex-wrap items-baseline gap-2.5";

      const numSpan = document.createElement("span");
      numSpan.className = "font-mono-code text-xs text-[#EF4444] shrink-0";
      numSpan.textContent = srv.code;

      const titleSpan = document.createElement("h4");
      titleSpan.className = "text-sm sm:text-[15px] font-semibold text-[#F8FAFC]";
      titleSpan.textContent = srv.name;

      const badgeSpan = document.createElement("span");
      badgeSpan.className =
        "font-mono-code text-[10px] text-[#94A3B8] px-2 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)]";
      badgeSpan.textContent = srv.badge;

      leftWrap.append(numSpan, titleSpan, badgeSpan);

      const plusSpan = document.createElement("span");
      plusSpan.className = "srv-toggle-icon font-mono-code text-base text-[#94A3B8] shrink-0 leading-none";
      plusSpan.textContent = "+";

      btn.append(leftWrap, plusSpan);

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "srv-item-body";
      bodyDiv.id = `gs-service-body-${key}-${idx}`;
      bodyDiv.setAttribute("aria-hidden", String(!isFirst));

      const innerDiv = document.createElement("div");
      innerDiv.className = "srv-item-inner";

      const contentBox = document.createElement("div");
      contentBox.className = "pt-3 pl-0 sm:pl-8 space-y-2.5 text-xs";

      // Назначение и решаемые задачи без лишних рамок
      const metaGrid = document.createElement("div");
      metaGrid.className =
        "grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2.5 border-b border-[var(--border-subtle)]";

      const pCol = document.createElement("div");
      const pLbl = document.createElement("div");
      pLbl.className = "font-mono-code text-[10px] text-[#64748B] uppercase mb-0.5";
      pLbl.textContent = gsT("Назначение");
      const pTxt = document.createElement("p");
      pTxt.className = "text-[#F8FAFC] leading-snug";
      pTxt.textContent = srv.purpose;
      pCol.append(pLbl, pTxt);

      const prCol = document.createElement("div");
      const prLbl = document.createElement("div");
      prLbl.className = "font-mono-code text-[10px] text-[#64748B] uppercase mb-0.5";
      prLbl.textContent = gsT("Решаемые задачи");
      const prTxt = document.createElement("p");
      prTxt.className = "text-[#94A3B8] leading-snug";
      prTxt.textContent = srv.problems;
      prCol.append(prLbl, prTxt);

      metaGrid.append(pCol, prCol);

      // Возможности + Итог
      const capList = document.createElement("ul");
      capList.className = "space-y-1 text-[#94A3B8]";
      srv.capabilities.forEach((c) => {
        const li = document.createElement("li");
        li.className = "flex items-start gap-2";
        const bullet = document.createElement("span");
        bullet.className = "text-[#EF4444]";
        bullet.textContent = "•";
        const txt = document.createElement("span");
        txt.textContent = c;
        li.append(bullet, txt);
        capList.appendChild(li);
      });

      const resLine = document.createElement("div");
      resLine.className = "pt-1 text-[#F8FAFC]";
      const resTag = document.createElement("span");
      resTag.className = "font-mono-code text-[10px] text-[#EF4444] uppercase mr-1.5";
      resTag.textContent = gsT("Итог:");
      resLine.append(resTag, document.createTextNode(srv.result));

      contentBox.append(metaGrid, capList, resLine);
      innerDiv.appendChild(contentBox);
      bodyDiv.appendChild(innerDiv);

      article.append(btn, bodyDiv);
      container.appendChild(article);
    });
  }

  function toggleSubserviceItem(articleEl, btnEl) {
    const isOpen = articleEl.classList.contains("is-open");
    document.querySelectorAll("#subservicesContainer .srv-item").forEach((el) => {
      el.classList.remove("is-open");
      const b = el.querySelector("button");
      if (b) b.setAttribute("aria-expanded", "false");
      el.querySelector(".srv-item-body")?.setAttribute("aria-hidden", "true");
    });
    if (!isOpen) {
      articleEl.classList.add("is-open");
      btnEl.setAttribute("aria-expanded", "true");
      articleEl.querySelector(".srv-item-body")?.setAttribute("aria-hidden", "false");
    }
  }

  const directionTabs = Array.from(document.querySelectorAll('#services [role="tab"]'));
  directionTabs.forEach((tab, index) => {
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % directionTabs.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
        next = (index - 1 + directionTabs.length) % directionTabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = directionTabs.length - 1;
      else return;
      event.preventDefault();
      const target = directionTabs[next];
      selectServiceDirection(target.id.slice("dir-tab-".length));
      target.focus({ preventScroll: true });
    });
  });
  renderDirectionContent("web");

  gsRegisterSearchEntries(
    Object.entries(servicesData).flatMap(([key, data]) => [
      {
        title: data.title,
        kind: gsT("Направление"),
        section: "services",
        keywords: data.overview + " " + data.tag,
        select: () => openServiceFromSearch(key, 0),
      },
      ...data.items.map((srv, idx) => ({
        title: srv.name,
        kind: gsT("Услуга"),
        section: "services",
        keywords: [srv.badge, srv.purpose, srv.problems, ...srv.capabilities, srv.result].join(" "),
        select: () => openServiceFromSearch(key, idx),
      })),
    ]),
  );
  function openServiceFromSearch(key, idx) {
    selectServiceDirection(key, true, idx);
    return document.querySelectorAll("#subservicesContainer .srv-item")[idx]?.querySelector("button");
  }

  return { selectServiceDirection };
}
