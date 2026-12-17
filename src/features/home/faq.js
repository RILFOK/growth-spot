export function initFaq({ gsT, bio, gsNavigationMotion, gsRegisterSearchEntries }) {
  const categoryNames = {
    cost: gsT("Стоимость и оплата"),
    dev: gsT("Разработка"),
    collab: gsT("Сотрудничество"),
    handover: gsT("Передача проекта"),
    support: gsT("Поддержка и развитие"),
    all: gsT("Все разделы"),
  };

  const faqDatabase = [
    // 01. Стоимость и оплата
    {
      id: "FAQ-01",
      num: "01",
      cat: "cost",
      q: gsT("Сколько стоит разработка сайта?"),
      a: [
        gsT(
          "Стоимость рассчитывается индивидуально и зависит от типа проекта, количества страниц, сложности дизайна, функциональности, интеграций и технических требований.",
        ),
        gsT(
          "После обсуждения задачи формируется предварительная оценка, а окончательная стоимость согласовывается до начала работ.",
        ),
      ],
      badges: [gsT("Индивидуальный расчёт"), gsT("Фиксация до старта")],
    },
    {
      id: "FAQ-02",
      num: "02",
      cat: "cost",
      q: gsT("Что входит в стоимость разработки?"),
      a: [
        gsT(
          "В зависимости от проекта стоимость включает анализ требований, проектирование структуры, разработку дизайна, адаптивную вёрстку, программирование, настройку интеграций, тестирование, запуск и подготовку документации.",
        ),
        gsT("Точный состав работ фиксируется в техническом задании и договоре."),
      ],
      badges: [gsT("Состав работ в ТЗ"), gsT("Полный цикл")],
    },
    {
      id: "FAQ-03",
      num: "03",
      cat: "cost",
      q: gsT("Как происходит оплата проекта?"),
      a: [
        gsT(
          "Порядок оплаты согласовывается индивидуально. Возможна поэтапная оплата с предварительным авансом либо другой согласованный график платежей по этапам.",
        ),
        gsT(
          "Оплата производится по официальным реквизитам индивидуального предпринимателя с предоставлением необходимых платёжных и закрывающих документов. При применении НПД на каждую оплату предоставляется чек НПД.",
        ),
      ],
      badges: [gsT("Реквизиты ИП"), gsT("Поэтапная оплата"), gsT("Закрывающие документы")],
    },
    {
      id: "FAQ-04",
      num: "04",
      cat: "cost",
      q: gsT("Может ли стоимость измениться в процессе работы?"),
      a: [
        gsT(
          "Стоимость согласованного объёма работ не изменяется в одностороннем порядке. Если в процессе разработки потребуется добавить новые функции, изменить утверждённые решения или расширить первоначальные требования, стоимость и сроки дополнительных работ согласовываются отдельно.",
        ),
        gsT(
          "Исправление ошибок исполнителя и несоответствий техническому заданию не требует дополнительной оплаты.",
        ),
      ],
      badges: [gsT("Согласованная стоимость"), gsT("Исправление ошибок исполнителя")],
    },
    {
      id: "FAQ-05",
      num: "05",
      cat: "cost",
      q: gsT("Какие дополнительные расходы могут возникнуть?"),
      a: [
        gsT(
          "Отдельных расходов могут потребовать домен, хостинг, серверная инфраструктура, платные лицензии, изображения, шрифты, сторонние сервисы и интеграции.",
        ),
        gsT(
          "Необходимость таких расходов обсуждается заранее. Если они не включены в стоимость разработки, заказчик оплачивает их отдельно напрямую провайдерам.",
        ),
      ],
      badges: [gsT("Прозрачная смета"), gsT("Аккаунты заказчика")],
    },

    // 02. Разработка
    {
      id: "FAQ-06",
      num: "06",
      cat: "dev",
      q: gsT("Сколько времени занимает разработка?"),
      a: [
        gsT(
          "Сроки зависят от сложности проекта, количества страниц, функциональности, готовности материалов и скорости согласования промежуточных результатов.",
        ),
        gsT("После анализа задачи формируется график разработки с основными этапами и сроками выполнения."),
      ],
      badges: [gsT("График этапов"), gsT("Контрольные точки")],
    },
    {
      id: "FAQ-07",
      num: "07",
      cat: "dev",
      q: gsT("Можно ли доработать существующий сайт?"),
      a: [
        gsT(
          "Да. Возможность доработки определяется после анализа текущего сайта, его архитектуры, технологического стека и состояния исходного кода.",
        ),
        gsT(
          "По результатам анализа предлагается подходящий вариант: локальные исправления, расширение функциональности, модернизация интерфейса или полная переработка проекта.",
        ),
      ],
      badges: [gsT("Аудит кода"), gsT("Модернизация")],
    },
    {
      id: "FAQ-08",
      num: "08",
      cat: "dev",
      q: gsT("Можно ли заказать только дизайн?"),
      a: [
        gsT(
          "Да. Проектирование интерфейсов, прототипирование, UI/UX-дизайн и редизайн доступны как самостоятельные услуги.",
        ),
        gsT(
          "По согласованным требованиям подготавливаются дизайн-макеты в Figma для необходимых типов устройств с возможностью передачи другому разработчику.",
        ),
      ],
      badges: ["Figma", gsT("UI/UX-дизайн"), gsT("Передача в разработку")],
    },
    {
      id: "FAQ-09",
      num: "09",
      cat: "dev",
      q: gsT("Можно ли подключить CRM и другие сервисы?"),
      a: [
        gsT(
          "Да. Возможна интеграция с CRM-системами, платёжными сервисами, системами аналитики, уведомлений, внешними базами данных и другими платформами.",
        ),
        gsT(
          "Возможность подключения определяется технической документацией, доступностью API и условиями соответствующего сервиса.",
        ),
      ],
      badges: [gsT("CRM и API"), gsT("Платёжные шлюзы"), gsT("Вебхуки")],
    },
    {
      id: "FAQ-10",
      num: "10",
      cat: "dev",
      q: gsT("Что потребуется от меня для начала работы?"),
      a: [
        gsT(
          "Для начала необходимо обсудить задачи проекта, особенности бизнеса, целевую аудиторию, желаемую функциональность и визуальные предпочтения. При наличии предоставляются фирменный стиль, логотип, тексты и изображения.",
        ),
        gsT("Если часть требований ещё не сформирована, их можно определить совместно на этапе обсуждения."),
      ],
      badges: [gsT("Брифинг"), gsT("Помощь с ТЗ")],
    },
    {
      id: "FAQ-11",
      num: "11",
      cat: "dev",
      q: gsT("Будет ли сайт адаптирован под мобильные устройства и SEO?"),
      a: [
        gsT(
          "Да, все новые сайты проектируются адаптивными — под компьютеры, планшеты и смартфоны. Также выполняется базовая техническая SEO-подготовка: семантическая разметка, метаданные, ЧПУ, карта сайта, настройки индексации и оптимизация загрузки.",
        ),
        gsT(
          "Комплексное поисковое продвижение и подготовка SEO-контента не входят в базовую разработку и обсуждаются отдельно.",
        ),
      ],
      badges: ["Mobile First", gsT("Техническое SEO")],
    },

    // 03. Сотрудничество
    {
      id: "FAQ-12",
      num: "12",
      cat: "collab",
      q: gsT("С кем я буду взаимодействовать в процессе работы?"),
      a: [
        bio,
        gsT(
          "Такой формат исключает лишних посредников и сохраняет единое понимание задач на протяжении всего проекта.",
        ),
      ],
      badges: [gsT("Напрямую с основателем"), gsT("Без посредников")],
    },
    {
      id: "FAQ-13",
      num: "13",
      cat: "collab",
      q: gsT("Работаете ли вы по договору?"),
      a: [
        gsT("Да. Growth Spot осуществляет деятельность официально через индивидуального предпринимателя."),
        gsT(
          "Перед началом сотрудничества согласовываются и фиксируются условия работы, стоимость, сроки, техническое задание, порядок оплаты и передачи результата.",
        ),
      ],
      badges: [gsT("Официальный договор"), gsT("ИП")],
    },
    {
      id: "FAQ-14",
      num: "14",
      cat: "collab",
      q: gsT("Можно ли работать полностью удалённо?"),
      a: [
        gsT(
          "Да. Все этапы сотрудничества выполняются дистанционно: обсуждение задачи, согласование требований, оформление документов, оплата, демонстрация промежуточных результатов и передача готового проекта.",
        ),
        gsT("Личное присутствие заказчика не требуется."),
      ],
      badges: [gsT("100% дистанционно"), gsT("ЭДО / Договор")],
    },
    {
      id: "FAQ-15",
      num: "15",
      cat: "collab",
      q: gsT("Как согласовываются промежуточные результаты?"),
      a: [
        gsT(
          "Работа разделяется на согласованные этапы. После завершения этапа заказчику предоставляется результат для ознакомления и проверки: структура, прототипы, дизайн-макеты или рабочая версия проекта.",
        ),
        gsT(
          "Заказчик может направить замечания в установленном порядке. Согласованные результаты фиксируются, а приёмка выполняется в соответствии с условиями договора.",
        ),
      ],
      badges: [gsT("Поэтапная приёмка"), gsT("Демо на стенде")],
    },
    {
      id: "FAQ-16",
      num: "16",
      cat: "collab",
      q: gsT("Что произойдёт при отмене проекта?"),
      a: [
        gsT(
          "При прекращении сотрудничества производится расчёт фактически выполненных работ, оказанных услуг и подлежащих оплате расходов.",
        ),
        gsT(
          "Если внесённая оплата превышает рассчитанную сумму, оставшаяся часть возвращается заказчику в порядке, определённом договором и законодательством.",
        ),
      ],
      badges: [gsT("Честный расчёт"), gsT("Возврат остатка")],
    },

    // 04. Передача проекта
    {
      id: "FAQ-17",
      num: "17",
      cat: "handover",
      q: gsT("Кому принадлежит исходный код?"),
      a: [
        gsT(
          "Исключительные права на согласованный оригинальный результат разработки передаются заказчику в объёме, предусмотренном договором, после полной оплаты, приёмки и фактической передачи.",
        ),
        gsT(
          "Сторонние библиотеки и лицензируемые компоненты используются на соответствующих лицензионных условиях.",
        ),
      ],
      badges: [gsT("Исключительные права"), gsT("Передача исходников")],
    },
    {
      id: "FAQ-18",
      num: "18",
      cat: "handover",
      q: gsT("Кому принадлежат домен и хостинг?"),
      a: [
        gsT(
          "Домен регистрируется на заказчика, а аккаунты хостинга и рабочих сервисов оформляются на его имя. При необходимости Growth Spot помогает с выбором, настройкой и подключением инфраструктуры.",
        ),
        gsT(
          "После передачи проекта заказчик сохраняет полный контроль над аккаунтами и самостоятельно управляет их продлением.",
        ),
      ],
      badges: [gsT("Домен на клиента"), gsT("Контроль доступа")],
    },
    {
      id: "FAQ-19",
      num: "19",
      cat: "handover",
      q: gsT("Будет ли предоставлена документация?"),
      a: [
        gsT(
          "В соответствии с условиями проекта подготавливается техническая документация, включающая описание структуры приложения, инструкции по установке и запуску, настройке окружения, развёртыванию и эксплуатации.",
        ),
        gsT("Состав и детализация документации согласовываются с учётом сложности проекта."),
      ],
      badges: [gsT("README / Инструкции"), gsT("Описание окружения")],
    },
    {
      id: "FAQ-20",
      num: "20",
      cat: "handover",
      q: gsT("Смогу ли я самостоятельно управлять сайтом и передать его другому разработчику?"),
      a: [
        gsT(
          "Да, если проект предусматривает административную панель или CMS, вы сможете управлять страницами, товарами, заказами и заявками без изменения исходного кода.",
        ),
        gsT(
          "После получения комплекта кода, документации и доступов вы также можете привлекать других специалистов — архитектура проектируется без привязки к закрытым решениям студии.",
        ),
      ],
      badges: [gsT("Админ-панель"), gsT("Без привязки к студии")],
    },

    // 05. Поддержка и развитие
    {
      id: "FAQ-21",
      num: "21",
      cat: "support",
      q: gsT("Предоставляется ли техническая поддержка и обязательна ли она?"),
      a: [
        gsT(
          "Техническое сопровождение является полностью добровольной услугой. После передачи проекта вы можете обслуживать сайт самостоятельно или заключить соглашение на поддержку: обновления компонентов, мониторинг, консультации и небольшие доработки.",
        ),
        gsT(
          "Отказ от платного сопровождения не отменяет предусмотренные договором гарантийные обязательства.",
        ),
      ],
      badges: [gsT("Добровольно"), gsT("Сопровождение по запросу")],
    },
    {
      id: "FAQ-22",
      num: "22",
      cat: "support",
      q: gsT("Что делать, если после запуска обнаружится ошибка?"),
      a: [
        gsT(
          "Необходимо сообщить о проблеме, описать обстоятельства её возникновения и приложить скриншоты или запись экрана.",
        ),
        gsT(
          "В рамках гарантийных обязательств ошибки исполнителя, относящиеся к согласованным требованиям проекта, устраняются бесплатно. Проблемы на стороне внешних сервисов оцениваются после диагностики.",
        ),
      ],
      badges: [gsT("Гарантия по договору"), gsT("Бесплатное исправление")],
    },
    {
      id: "FAQ-23",
      num: "23",
      cat: "support",
      q: gsT("Можно ли развивать сайт после завершения разработки?"),
      a: [
        gsT(
          "Да. При проектировании закладывается модульная архитектура с учётом дальнейшего расширения функциональности: можно добавлять страницы, новые модули, личные кабинеты, интеграции и автоматизацию.",
        ),
        gsT("Каждый этап развития оценивается отдельно с учётом текущей архитектуры и новых задач бизнеса."),
      ],
      badges: [gsT("Модульный рост"), gsT("Новые интеграции")],
    },
  ];

  let activeCat = "cost";
  let searchTerm = "";
  let filteredList = [];
  let selectedIndex = 0;
  let viewerTimer = null;

  function getFilteredItems() {
    const q = searchTerm.trim().toLowerCase();
    return faqDatabase.filter((item) => {
      const matchCat = q ? true : activeCat === "all" || item.cat === activeCat;
      const matchText =
        !q || item.q.toLowerCase().includes(q) || item.a.some((p) => p.toLowerCase().includes(q));
      return matchCat && matchText;
    });
  }

  function renderQuestionsList(immediate = false) {
    filteredList = getFilteredItems();
    if (selectedIndex >= filteredList.length) selectedIndex = 0;

    const listEl = document.getElementById("faqQuestionsList");
    const headerEl = document.getElementById("faqListHeader");
    const countEl = document.getElementById("faqListCount");

    if (searchTerm.trim()) {
      headerEl.textContent = gsT("SEARCH // Результаты поиска");
    } else {
      const prefix = activeCat === "all" ? "ALL" : activeCat.toUpperCase();
      headerEl.textContent = `${prefix} // ${categoryNames[activeCat]}`;
    }
    countEl.textContent = `${String(filteredList.length).padStart(2, "0")}${gsT(" шт.")}`;

    if (!filteredList.length) {
      listEl.innerHTML = `
          <div class="p-6 text-center space-y-1.5">
            <div class="text-sm font-medium text-[#F8FAFC]">${gsT("Ничего не найдено")}</div>
            <p class="text-xs text-[#94A3B8]">${gsT("Попробуйте другой запрос или выберите раздел выше.")}</p>
          </div>
        `;
      renderEmptyViewer();
      return;
    }

    listEl.innerHTML = filteredList
      .map((item, idx) => {
        const isActive = idx === selectedIndex;
        return `
          <button type="button" data-faq-index="${idx}" aria-pressed="${isActive}" class="doc-row ${isActive ? "active" : ""} px-5 py-3.5 flex items-start justify-between gap-3 cursor-pointer">
            <div class="flex items-baseline gap-3">
              <span class="font-mono-code text-xs ${isActive ? "text-[#EF4444]" : "text-[#64748B]"} shrink-0">${item.num}</span>
              <span class="text-xs sm:text-[13px] font-medium leading-snug ${isActive ? "text-[#F8FAFC]" : "text-[#94A3B8]"}">${item.q}</span>
            </div>
            <span class="font-mono-code text-xs ${isActive ? "text-[#EF4444]" : "text-[#64748B]"} shrink-0 mt-0.5">→</span>
          </button>
        `;
      })
      .join("");

    updateViewer(immediate);
  }

  function renderEmptyViewer() {
    clearTimeout(viewerTimer);
    viewerTimer = null;
    document.getElementById("viewerBody").classList.remove("is-switching");
    document.getElementById("viewerDocCode").textContent = "DOC // EMPTY";
    document.getElementById("viewerCatLabel").textContent = gsT("Нет совпадений");
    document.getElementById("viewerBadges").innerHTML = "";
    document.getElementById("viewerQuestion").textContent = gsT("По вашему запросу не найдено статей");
    document.getElementById("viewerAnswer").innerHTML = gsT(
      "<p>Очистите строку поиска или выберите одну из пяти категорий выше.</p>",
    );
    document.getElementById("viewerCounter").textContent = "00 / 00";
  }

  function updateViewer(immediate = false) {
    const item = filteredList[selectedIndex];
    if (!item) return;

    const bodyEl = document.getElementById("viewerBody");
    clearTimeout(viewerTimer);
    const render = () => {
      viewerTimer = null;
      if (filteredList[selectedIndex] !== item) {
        bodyEl.classList.remove("is-switching");
        return;
      }
      document.getElementById("viewerDocCode").textContent = `DOC // ${item.id}`;
      document.getElementById("viewerCatLabel").textContent = categoryNames[item.cat];
      document.getElementById("viewerQuestion").textContent = item.q;
      document.getElementById("viewerAnswer").replaceChildren(...item.a.map((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        return paragraph;
      }));
      document.getElementById("viewerBadges").innerHTML = item.badges
        .map(
          (b) =>
            `<span class="font-mono-code text-[10px] px-2 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)] text-[#94A3B8]">${b}</span>`,
        )
        .join("");
      document.getElementById("viewerCounter").textContent =
        `${String(selectedIndex + 1).padStart(2, "0")} / ${String(filteredList.length).padStart(2, "0")}`;

      bodyEl.classList.remove("is-switching");
    };
    if (immediate || gsNavigationMotion.matches) render();
    else {
      bodyEl.classList.add("is-switching");
      viewerTimer = setTimeout(render, 120);
    }
  }

  function selectFaqItem(idx) {
    if (idx === selectedIndex) return;
    const restoreFocus = document.activeElement?.matches("#faqQuestionsList .doc-row");
    selectedIndex = idx;
    renderQuestionsList();
    if (restoreFocus)
      document.querySelector("#faqQuestionsList .doc-row.active")?.focus({ preventScroll: true });
  }

  function navigateFaq(dir) {
    if (!filteredList.length) return;
    selectedIndex = (selectedIndex + dir + filteredList.length) % filteredList.length;
    renderQuestionsList();

    const activeBtn = document.querySelector("#faqQuestionsList .doc-row.active");
    if (activeBtn) {
      const list = document.getElementById("faqQuestionsList");
      const row = activeBtn.getBoundingClientRect(),
        box = list.getBoundingClientRect();
      const delta =
        row.top < box.top ? row.top - box.top : row.bottom > box.bottom ? row.bottom - box.bottom : 0;
      if (delta)
        list.scrollTo({
          top: list.scrollTop + delta,
          behavior: gsNavigationMotion.matches ? "instant" : "smooth",
        });
    }
  }

  function setFaqCategory(cat, itemId = null, immediate = false) {
    activeCat = cat;
    searchTerm = "";
    const searchInput = document.getElementById("faqSearch");
    if (searchInput) searchInput.value = "";
    selectedIndex = 0;

    ["cost", "dev", "collab", "handover", "support", "all"].forEach((c) => {
      const btn = document.getElementById("fcat-" + c);
      if (btn) btn.setAttribute("aria-pressed", String(c === cat));
    });

    if (itemId !== null)
      selectedIndex = Math.max(
        0,
        getFilteredItems().findIndex((entry) => entry.id === itemId),
      );
    renderQuestionsList(immediate);
  }

  function searchFaq(val) {
    searchTerm = val;
    selectedIndex = 0;
    renderQuestionsList();
  }

  // Инициализация
  renderQuestionsList();

  gsRegisterSearchEntries(
    faqDatabase.map((item) => ({
      title: item.q,
      kind: "FAQ",
      section: "faq",
      keywords: [categoryNames[item.cat], ...item.a, ...item.badges].join(" "),
      select: () => {
        setFaqCategory(item.cat, item.id, true);
        const row = document.querySelector("#faqQuestionsList .doc-row.active");
        if (row) {
          const list = document.getElementById("faqQuestionsList");
          list.scrollTop += row.getBoundingClientRect().top - list.getBoundingClientRect().top;
        }
        return document.getElementById("viewerQuestion");
      },
    })),
  );

  document.getElementById("faqQuestionsList").addEventListener("click", (event) => {
    const row = event.target.closest("[data-faq-index]");
    if (row) selectFaqItem(Number(row.dataset.faqIndex));
  });

  return { setFaqCategory, searchFaq, selectFaqItem, navigateFaq };
}
