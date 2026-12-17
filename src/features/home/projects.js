export function initProjects({ gsT, gsRegisterSearchEntries }) {
  document.getElementById("projects").addEventListener(
    "error",
    (event) => {
      if (event.target instanceof HTMLImageElement) gsHandleDemoImageError(event.target);
    },
    true,
  );

  const IMAGE_ASSETS = {
    monolitBuilding: {
      primary: "/assets/projects/monolit/industrial-complex.jpg",
    },
    medpulseCabinet: {
      primary: "/assets/projects/medpulse/diagnostic-center.jpg",
    },
    nordicLamp1: {
      primary: "/assets/projects/nordic-form/aura-pendant.jpg",
    },
    nordicChair: {
      primary: "/assets/projects/nordic-form/oslo-lounge.jpg",
    },
    nordicLamp2: {
      primary: "/assets/projects/nordic-form/solis-desk-lamp.jpg",
    },
  };

  function gsHandleDemoImageError(imgEl) {
    imgEl.style.visibility = "hidden";
    if (!imgEl.parentElement.querySelector(".gs-image-unavailable")) {
      const fallback = document.createElement("span");
      fallback.className = "gs-image-unavailable";
      fallback.textContent = gsT("Изображение недоступно");
      imgEl.parentElement.prepend(fallback);
    }
  }

  function renderImgTag(assetKey, altText, extraClasses) {
    const asset = IMAGE_ASSETS[assetKey];
    return `<img src="${asset.primary}" alt="${altText}" loading="lazy"  class="${extraClasses}" />`;
  }

  const CATEGORY_ORDER = ["sites", "ecommerce", "redesign", "systems"];

  // Все 5 демонстрационных концепций
  const projectsData = [
    {
      id: "monolit",
      category: "sites",
      categoryLabel: gsT("Сайты"),
      purposeTag: gsT("B2B / Инжиниринг"),
      brand: "MONOLIT",
      shortTitle: gsT("Инженерная компания"),
      headerTitle: gsT("MONOLIT — Проектно-строительная компания"),
      badge: gsT("Концепция сайта"),
      title: gsT("MONOLIT — Корпоративный сайт инженерной компании"),
      summary: gsT(
        "Демонстрационная концепция корпоративного сайта проектно-строительной организации с реестром объектов и расчётом сметы.",
      ),
      features: [
        gsT("Фильтрация реализованных объектов по назначению и площади"),
        gsT("Предварительный расчёт сметы и состава разделов проектной документации"),
        gsT("Раздел лицензий СРО, сертификатов и технической документации"),
        gsT("Маршрутизация заявок на расчёт в CRM отдела продаж"),
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "SSR / SEO"],
      renderCanvas: () => `
          <div class="w-full h-full bg-[#F3F4F6] text-slate-900 flex flex-col justify-between overflow-hidden">
            <div class="px-6 py-3 bg-white border-b border-slate-200 flex items-center justify-between text-xs shrink-0">
              <div class="flex items-center gap-2 font-extrabold tracking-tight text-slate-900">
                <span class="w-3 h-3 bg-amber-600 inline-block"></span>
                <span>MONOLIT</span>
                <span class="text-slate-400 font-normal">${gsT("/ Проектирование и генподряд")}</span>
              </div>
              <div class="flex items-center gap-5 text-slate-600 font-medium text-[11px]">
                <span class="text-slate-900">${gsT("Объекты")}</span>
                <span>${gsT("Компетенции")}</span>
                <span>${gsT("Документация")}</span>
                <span>${gsT("Контакты")}</span>
              </div>
              <span class="px-3 py-1.5 bg-slate-900 text-white text-[11px] font-medium">${gsT("Запросить смету")}</span>
            </div>

            <div class="px-6 py-4 grid grid-cols-12 gap-6 items-center my-auto">
              <div class="col-span-7 space-y-3">
                <div class="inline-flex items-center gap-2 px-2.5 py-0.5 bg-amber-600/10 text-amber-800 font-mono-code text-[10px] font-semibold">
                  <span>${gsT("ПРОМЫШЛЕННОЕ СТРОИТЕЛЬСТВО И BIM")}</span>
                </div>
                <h4 class="text-2xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">${gsT("\n                  Проектирование и возведение складских и производственных комплексов\n                ")}</h4>
                <p class="text-xs text-slate-600 leading-relaxed">${gsT("\n                  Полный цикл инженерных изысканий, разработка разделов КМ/КЖ, прохождение экспертизы и авторский надзор на площадке.\n                ")}</p>
                <div class="flex items-center gap-2.5 pt-1">
                  <span class="px-4 py-2 bg-amber-600 text-white font-semibold text-xs">${gsT("Рассчитать объект")}</span>
                  <span class="px-4 py-2 bg-white border border-slate-300 text-slate-800 font-medium text-xs">${gsT("Реестр объектов")}</span>
                </div>
              </div>

              <div class="col-span-5 space-y-2.5">
                <div class="relative h-44 rounded-lg overflow-hidden border border-slate-300 img-fallback-bg bg-slate-800">
                  ${renderImgTag("monolitBuilding", gsT("Промышленный объект MONOLIT"), "w-full h-full object-cover")}
                  <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-3 text-white">
                    <div class="font-mono-code text-[10px] text-amber-400">${gsT("ОБЪЕКТ №42 · ЛОГИСТИЧЕСКИЙ ХАБ")}</div>
                    <div class="text-xs font-semibold">${gsT("Площадь 18 400 м² · Каркас КМ")}</div>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-2 text-[11px]">
                  <div class="bg-white border border-slate-200 px-3 py-2 rounded">
                    <span class="text-slate-400 block text-[10px]">${gsT("Проектирование")}</span>
                    <strong class="text-slate-900 font-semibold">BIM / Revit 3D</strong>
                  </div>
                  <div class="bg-white border border-slate-200 px-3 py-2 rounded">
                    <span class="text-slate-400 block text-[10px]">${gsT("Сопровождение")}</span>
                    <strong class="text-slate-900 font-semibold">${gsT("Госэкспертиза РФ")}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div class="px-6 py-2.5 bg-white border-t border-slate-200 grid grid-cols-3 gap-4 text-[11px] shrink-0">
              <div><strong class="text-slate-900">${gsT("01. Изыскания")}</strong> <span class="text-slate-500">${gsT("· Геодезия и геология")}</span></div>
              <div><strong class="text-slate-900">${gsT("02. Конструктив")}</strong> <span class="text-slate-500">${gsT("· Разделы КМ и КЖ")}</span></div>
              <div><strong class="text-slate-900">${gsT("03. Генподряд")}</strong> <span class="text-slate-500">${gsT("· Сдача под ключ")}</span></div>
            </div>
          </div>
        `,
    },
    {
      id: "medpulse",
      category: "sites",
      categoryLabel: gsT("Сайты"),
      purposeTag: gsT("Медицина / Запись"),
      brand: "MEDPULSE",
      shortTitle: gsT("Медицинский центр"),
      headerTitle: gsT("MEDPULSE — Центр превентивной диагностики"),
      badge: gsT("Концепция сайта"),
      title: gsT("MEDPULSE — Сайт центра превентивной диагностики"),
      summary: gsT(
        "Концепция медицинского портала с каталогом программ диагностики, профилями специалистов и онлайн-записью на приём.",
      ),
      features: [
        gsT("Онлайн-запись к врачу с выбором отделения и свободного времени"),
        gsT("Каталог комплексных программ Check-Up с перечнем исследований"),
        gsT("Карточки специалистов с квалификацией и расписанием приёма"),
        gsT("Адаптивный интерфейс для быстрой записи пациентов со смартфона"),
      ],
      stack: ["Next.js", "React", "REST API", "Headless CMS"],
      renderCanvas: () => `
          <div class="w-full h-full bg-[#F6FAFA] text-slate-800 flex flex-col justify-between overflow-hidden">
            <div class="px-6 py-3 bg-white border-b border-teal-900/10 flex items-center justify-between text-xs shrink-0">
              <div class="flex items-center gap-2 font-bold text-teal-900">
                <span class="w-2.5 h-2.5 rounded-full bg-teal-600"></span>
                <span>MEDPULSE</span>
              </div>
              <div class="flex items-center gap-5 text-slate-500 text-[11px]">
                <span class="text-teal-800 font-medium">${gsT("Диагностика")}</span>
                <span>${gsT("Программы Check-Up")}</span>
                <span>${gsT("Специалисты")}</span>
                <span>${gsT("Филиалы")}</span>
              </div>
              <span class="px-3.5 py-1.5 rounded-full bg-teal-600 text-white text-[11px] font-medium">${gsT("Онлайн-запись")}</span>
            </div>

            <div class="px-6 py-4 grid grid-cols-12 gap-6 items-center my-auto">
              <div class="col-span-7 space-y-3">
                <span class="inline-block px-2.5 py-0.5 rounded-full bg-teal-600/10 text-teal-800 text-[10px] font-semibold">${gsT("\n                  ПРЕВЕНТИВНАЯ МЕДИЦИНА И ЛАБОРАТОРИЯ\n                ")}</span>
                <h4 class="text-2xl font-bold text-slate-900 leading-tight">${gsT("\n                  Комплексная диагностика здоровья за один визит\n                ")}</h4>
                <p class="text-xs text-slate-600 leading-relaxed">${gsT("\n                  Персональные программы обследования, диагностическое оборудование экспертного класса и результаты анализов в личном кабинете пациента.\n                ")}</p>

                <div class="p-3 rounded-xl bg-white border border-slate-200 shadow-sm grid grid-cols-3 gap-2 items-center text-[11px]">
                  <div class="px-2">
                    <span class="text-[9px] text-slate-400 block">${gsT("Направление")}</span>
                    <strong class="text-slate-800 font-medium">${gsT("Кардиология")}</strong>
                  </div>
                  <div class="px-2 border-l border-slate-100">
                    <span class="text-[9px] text-slate-400 block">${gsT("Ближайший слот")}</span>
                    <strong class="text-teal-700 font-semibold">${gsT("Сегодня, 15:30")}</strong>
                  </div>
                  <div class="text-right">
                    <span class="inline-block px-3.5 py-1.5 rounded-lg bg-teal-600 text-white font-medium text-[11px]">${gsT("Записаться")}</span>
                  </div>
                </div>
              </div>

              <div class="col-span-5">
                <div class="relative h-56 rounded-xl overflow-hidden border border-teal-900/10 img-fallback-bg bg-teal-900">
                  ${renderImgTag("medpulseCabinet", gsT("Диагностический кабинет MEDPULSE"), "w-full h-full object-cover")}
                  <div class="absolute bottom-3 inset-x-3 rounded-lg bg-white/95 backdrop-blur px-3.5 py-2.5 shadow">
                    <div class="text-xs font-bold text-slate-900">${gsT("Check-Up «Базовый»")}</div>
                    <div class="text-[10px] text-slate-500 mt-0.5">${gsT("УЗИ, ЭКГ, 14 анализов и заключение терапевта")}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="px-6 py-2.5 bg-white border-t border-teal-900/10 grid grid-cols-3 gap-4 text-[11px] text-slate-600 shrink-0">
              <div><strong class="text-teal-800">${gsT("Кардиология")}</strong>${gsT(" · ЭКГ и ЭхоКГ")}</div>
              <div><strong class="text-teal-800">${gsT("УЗИ-центр")}</strong>${gsT(" · Экспертный класс")}</div>
              <div><strong class="text-teal-800">${gsT("Лаборатория")}</strong>${gsT(" · Готовность за 1 день")}</div>
            </div>
          </div>
        `,
    },
    {
      id: "nordic-form",
      category: "ecommerce",
      categoryLabel: gsT("Интернет-магазины"),
      purposeTag: gsT("E-Commerce / Интерьер"),
      brand: "NORDIC FORM",
      shortTitle: gsT("Магазин света и мебели"),
      headerTitle: gsT("NORDIC FORM — Интернет-магазин мебели и света"),
      badge: gsT("Концепция магазина"),
      title: gsT("NORDIC FORM — Интернет-магазин мебели и освещения"),
      summary: gsT(
        "Демонстрационная концепция онлайн-витрины дизайнерского света и мебели с фильтрацией по материалам, ценами и корзиной.",
      ),
      features: [
        gsT("Фильтрация каталога по категориям, материалам отделки и наличию"),
        gsT("Карточки товаров с фотографиями, габаритами и выбором модификации"),
        gsT("Корзина с расчётом доставки и подключением интернет-эквайринга"),
        gsT("Синхронизация остатков и статусов заказов с учётной системой"),
      ],
      stack: ["Next.js", "Node.js", "PostgreSQL", gsT("Платёжные интеграции")],
      renderCanvas: () => `
          <div class="w-full h-full bg-[#FAF8F5] text-stone-900 flex flex-col justify-between overflow-hidden">
            <div class="px-6 py-3 bg-[#FAF8F5] border-b border-stone-200 flex items-center justify-between text-xs shrink-0">
              <span class="font-bold tracking-[0.18em] text-stone-900">NORDIC FORM</span>
              <div class="flex items-center gap-5 text-stone-500 text-[11px]">
                <span class="text-stone-900 font-semibold">${gsT("Освещение")}</span>
                <span>${gsT("Кресла и стулья")}</span>
                <span>${gsT("Столы")}</span>
                <span>${gsT("Шоурум")}</span>
              </div>
              <span class="px-3 py-1 rounded-full bg-stone-900 text-white text-[11px] font-medium">${gsT("Корзина · 2")}</span>
            </div>

            <div class="px-6 py-2 bg-white/75 border-b border-stone-200/80 flex items-center justify-between gap-2 text-[11px] shrink-0">
              <div class="flex items-center gap-1.5">
                <span class="px-2.5 py-1 rounded-full bg-stone-900 text-white font-medium">${gsT("Все модели (48)")}</span>
                <span class="px-2.5 py-1 rounded-full bg-stone-200/70 text-stone-700">${gsT("Подвесные")}</span>
                <span class="px-2.5 py-1 rounded-full bg-stone-200/70 text-stone-700">${gsT("Настольные")}</span>
                <span class="px-2.5 py-1 rounded-full bg-stone-200/70 text-stone-700">${gsT("Массив дуба")}</span>
              </div>
              <span class="text-stone-500 text-[10px]">${gsT("В наличии · Доставка по РФ")}</span>
            </div>

            <div class="px-6 py-4 grid grid-cols-3 gap-4 my-auto">
              <div class="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col justify-between">
                <div class="h-36 bg-stone-100 relative overflow-hidden img-fallback-bg">
                  ${renderImgTag("nordicLamp1", gsT("Подвесной светильник AURA PENDANT"), "w-full h-full object-cover")}
                  <span class="absolute top-2 left-2 px-2 py-0.5 bg-white/95 text-stone-900 text-[9px] font-semibold">${gsT("ХИТ")}</span>
                </div>
                <div class="p-3 space-y-2">
                  <div>
                    <div class="text-xs font-bold text-stone-900">AURA PENDANT</div>
                    <div class="text-[10px] text-stone-500">${gsT("Матовое стекло · Ø 320 мм")}</div>
                  </div>
                  <div class="flex items-center justify-between pt-1.5 border-t border-stone-100">
                    <span class="text-xs font-bold text-stone-900">24 900 ₽</span>
                    <span class="px-2.5 py-1 bg-amber-700 text-white text-[10px] font-medium rounded">${gsT("В корзину")}</span>
                  </div>
                </div>
              </div>

              <div class="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col justify-between">
                <div class="h-36 bg-stone-100 relative overflow-hidden img-fallback-bg">
                  ${renderImgTag("nordicChair", gsT("Дизайнерское кресло OSLO LOUNGE"), "w-full h-full object-cover")}
                </div>
                <div class="p-3 space-y-2">
                  <div>
                    <div class="text-xs font-bold text-stone-900">OSLO LOUNGE</div>
                    <div class="text-[10px] text-stone-500">${gsT("Массив дуба · Ткань букле")}</div>
                  </div>
                  <div class="flex items-center justify-between pt-1.5 border-t border-stone-100">
                    <span class="text-xs font-bold text-stone-900">58 400 ₽</span>
                    <span class="px-2.5 py-1 bg-stone-900 text-white text-[10px] font-medium rounded">${gsT("В корзину")}</span>
                  </div>
                </div>
              </div>

              <div class="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col justify-between">
                <div class="h-36 bg-stone-100 relative overflow-hidden img-fallback-bg">
                  ${renderImgTag("nordicLamp2", gsT("Настольная лампа SOLIS DESK LAMP"), "w-full h-full object-cover")}
                </div>
                <div class="p-3 space-y-2">
                  <div>
                    <div class="text-xs font-bold text-stone-900">SOLIS DESK LAMP</div>
                    <div class="text-[10px] text-stone-500">${gsT("Анодированная латунь")}</div>
                  </div>
                  <div class="flex items-center justify-between pt-1.5 border-t border-stone-100">
                    <span class="text-xs font-bold text-stone-900">19 200 ₽</span>
                    <span class="px-2.5 py-1 bg-stone-900 text-white text-[10px] font-medium rounded">${gsT("В корзину")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `,
    },
    {
      id: "vektor-cargo",
      category: "redesign",
      categoryLabel: gsT("Дизайн и редизайн"),
      purposeTag: gsT("UI/UX / Модернизация"),
      brand: "VEKTOR CARGO",
      shortTitle: gsT("Редизайн логистики"),
      headerTitle: gsT("VEKTOR CARGO — Сравнение редизайна (До / После)"),
      badge: gsT("Концепция редизайна"),
      title: gsT("VEKTOR CARGO — Редизайн логистической платформы"),
      summary: gsT(
        "Демонстрация модернизации сайта транспортной компании: сравнение устаревшего интерфейса и обновлённой B2B-системы.",
      ),
      features: [
        gsT("Интерактивное сравнение старой и новой версий одной организации"),
        gsT("Вынос калькулятора ставки и трекинга груза на первый экран"),
        gsT("Единая дизайн-система компонентов и адаптивная сетка в Figma"),
        gsT("Упрощение структуры тарифов и навигации для корпоративных клиентов"),
      ],
      stack: ["Figma", "UI-Kit", gsT("Прототипирование"), gsT("Адаптивный дизайн")],
      renderCanvas: (interactive = true) => `
          <div ${interactive ? 'id="vcCompareContainer"' : ""} class="vc-compare-root" style="--split: 50%;">

            <!-- СЛОЙ ПОСЛЕ (Современный интерфейс VEKTOR CARGO) -->
            <div class="vc-layer-base bg-[#0B1324] text-white flex flex-col justify-between">
              <div class="px-6 py-3 bg-[#080E1C] border-b border-sky-400/15 flex items-center justify-between text-xs shrink-0">
                <div class="flex items-center gap-2 font-bold tracking-wider text-white">
                  <span class="w-2.5 h-2.5 bg-sky-500 inline-block"></span>
                  <span>VEKTOR CARGO</span>
                </div>
                <div class="flex items-center gap-4 text-slate-300 text-[11px]">
                  <span>${gsT("Направления")}</span>
                  <span>${gsT("Контейнеры")}</span>
                  <span>${gsT("Трекинг груза")}</span>
                </div>
                <span class="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 font-mono-code text-[10px]">${gsT("ПОСЛЕ · Новый UI")}</span>
              </div>

              <div class="px-6 py-4 grid grid-cols-12 gap-6 items-center my-auto">
                <div class="col-span-7 space-y-2.5">
                  <span class="inline-block px-2.5 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono-code text-[10px]">${gsT("\n                    МУЛЬТИМОДАЛЬНАЯ ЛОГИСТИКА\n                  ")}</span>
                  <h4 class="text-xl font-bold leading-snug text-white">${gsT("\n                    Контейнерные и сборные перевозки с онлайн-трекингом\n                  ")}</h4>
                  <p class="text-xs text-slate-300 leading-relaxed">${gsT("\n                    Мгновенный расчёт стоимости рейса, оформление заявок без звонков и контроль статуса груза в реальном времени.\n                  ")}</p>
                </div>

                <div class="col-span-5 rounded-xl bg-[#111D35] border border-sky-400/25 p-4 space-y-2.5 text-xs">
                  <div class="font-semibold text-sky-300 text-[11px]">${gsT("Калькулятор перевозки")}</div>
                  <div class="space-y-1.5 text-[11px]">
                    <div class="px-2.5 py-1.5 rounded bg-[#080F1E] border border-white/10 text-slate-200">${gsT("Москва → Новосибирск")}</div>
                    <div class="px-2.5 py-1.5 rounded bg-[#080F1E] border border-white/10 text-slate-400">${gsT("Фура 20 т · Тент")}</div>
                  </div>
                  <div class="py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-center text-xs">${gsT("\n                    Рассчитать ставку\n                  ")}</div>
                </div>
              </div>

              <div class="px-6 py-2.5 bg-[#080E1C] border-t border-sky-400/15 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
                <span>${gsT("Чистая структура · Фокус на целевом действии")}</span>
                <span class="font-mono-code text-sky-400">UI-Kit · Adaptive</span>
              </div>
            </div>

            <!-- СЛОЙ ДО (Устаревший интерфейс той же компании VEKTOR CARGO) -->
            <div class="vc-layer-before bg-[#E5E7EB] text-slate-800 flex flex-col justify-between">
              <div class="px-6 py-3 bg-[#D1D5DB] border-b border-slate-400 flex items-center justify-between text-xs shrink-0">
                <div class="flex items-center gap-2 font-serif font-bold text-slate-800">
                  <span class="w-2.5 h-2.5 bg-slate-600 inline-block"></span>
                  <span>${gsT("VEKTOR CARGO (ООО «Вектор»)")}</span>
                </div>
                <div class="flex items-center gap-3 text-slate-600 underline text-[11px]">
                  <span>${gsT("Главная")}</span>
                  <span>${gsT("О компании")}</span>
                  <span>${gsT("Прайс-лист")}</span>
                  <span>${gsT("Автопарк")}</span>
                </div>
                <span class="px-2.5 py-1 bg-slate-500 text-white font-mono-code text-[10px]">${gsT("ДО · Старый сайт")}</span>
              </div>

              <div class="px-6 py-4 grid grid-cols-12 gap-6 items-center my-auto">
                <div class="col-span-7 space-y-2.5">
                  <span class="inline-block px-2.5 py-0.5 bg-slate-300 text-slate-700 font-mono-code text-[10px]">${gsT("\n                    ГРУЗОПЕРЕВОЗКИ ПО РОССИИ И СНГ\n                  ")}</span>
                  <h4 class="text-xl font-serif font-bold leading-snug text-slate-800">${gsT("\n                    Добро пожаловать на официальный сайт компании Вектор Карго\n                  ")}</h4>
                  <p class="text-xs text-slate-600 leading-relaxed">${gsT("\n                    Наша компания оказывает транспортно-экспедиционные услуги с 2012 года. Для уточнения стоимости перевозки скачайте прайс-лист в формате Word или позвоните диспетчеру.\n                  ")}</p>
                  <div class="pt-1">
                    <span class="inline-block px-3.5 py-1.5 bg-slate-600 text-white text-xs">${gsT("Скачать прайс-лист.doc")}</span>
                  </div>
                </div>

                <div class="col-span-5 border border-slate-400 bg-slate-200 p-4 space-y-2 text-xs">
                  <div class="font-bold text-slate-700 text-[11px] border-b border-slate-300 pb-1">${gsT("Новости компании")}</div>
                  <div class="text-[11px] text-slate-600 space-y-1.5">
                    <p>${gsT("• Обновлён график работы склада в праздничные дни.")}</p>
                    <p>${gsT("• Принимаем заявки на перевозки по факсу и телефону.")}</p>
                  </div>
                </div>
              </div>

              <div class="px-6 py-2.5 bg-[#D1D5DB] border-t border-slate-400 flex items-center justify-between text-[11px] text-slate-600 shrink-0">
                <span>${gsT("Устаревшая сетка · Нет онлайн-расчёта")}</span>
                <span class="font-mono-code">Legacy Layout</span>
              </div>
            </div>

            <!-- Захватываемый разделитель (мышь, touch и клавиатура, 0–100%) -->
            <div
              ${interactive ? gsT('id="vcDivider" role="slider" tabindex="0" aria-label="Разделитель сравнения До и После" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"') : 'aria-hidden="true"'}
              class="vc-divider-line"
            >
              <div class="vc-divider-knob font-mono-code text-xs" aria-hidden="true">⇄</div>
            </div>

          </div>
        `,
    },
    {
      id: "nexus-ops",
      category: "systems",
      categoryLabel: gsT("Веб-системы"),
      purposeTag: gsT("B2B Система / Учёт"),
      brand: "NEXUS OPS",
      shortTitle: gsT("Система управления поставками"),
      headerTitle: gsT("NEXUS OPS — Система управления поставками"),
      badge: gsT("Концепция веб-системы"),
      title: gsT("NEXUS OPS — Веб-система управления поставками"),
      summary: gsT(
        "Концепция внутренней операционной системы с ролевым доступом, реестром отгрузок, фильтрацией статусов и аналитикой.",
      ),
      features: [
        gsT("Боковая навигация по модулям: поставки, контрагенты, склад и документы"),
        gsT("Реестр заказов с фильтрацией по статусам, срокам и ответственным"),
        gsT("Разграничение прав доступа по ролям (RBAC) и журнал действий"),
        gsT("Интеграция по REST API с учётными системами и уведомлениями"),
      ],
      stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma · RBAC"],
      renderCanvas: () => `
          <div class="w-full h-full bg-[#0A0E14] text-slate-100 grid grid-cols-12 overflow-hidden">
            <aside class="col-span-3 bg-[#0E141D] border-r border-slate-800 p-3 flex flex-col justify-between text-xs">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between px-2 py-1 border-b border-slate-800/80">
                  <div class="flex items-center gap-2 font-bold tracking-wide text-white">
                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span>NEXUS OPS</span>
                  </div>
                  <span class="font-mono-code text-[9px] text-slate-500">v2.4</span>
                </div>

                <div class="space-y-0.5 text-[11px]">
                  <div class="px-2.5 py-1.5 rounded bg-emerald-500/15 text-emerald-300 font-medium flex items-center justify-between">
                    <span>${gsT("Реестр поставок")}</span>
                    <span class="font-mono-code text-[9px] text-emerald-400">48</span>
                  </div>
                  <div class="px-2.5 py-1.5 rounded text-slate-400 flex items-center justify-between">
                    <span>${gsT("Контрагенты")}</span>
                    <span class="font-mono-code text-[9px] text-slate-600">19</span>
                  </div>
                  <div class="px-2.5 py-1.5 rounded text-slate-400 flex items-center justify-between">
                    <span>${gsT("Складские остатки")}</span>
                    <span class="font-mono-code text-[9px] text-slate-600">312</span>
                  </div>
                  <div class="px-2.5 py-1.5 rounded text-slate-400 flex items-center justify-between">
                    <span>${gsT("Акты и УПД")}</span>
                    <span class="font-mono-code text-[9px] text-slate-600">14</span>
                  </div>
                  <div class="px-2.5 py-1.5 rounded text-slate-400">${gsT("Журнал событий")}</div>
                </div>
              </div>

              <div class="space-y-2">
                <div class="px-2.5 py-1.5 rounded bg-[#111822] border border-slate-800 text-[10px] space-y-0.5">
                  <div class="text-slate-400">${gsT("Синхронизация 1С / API")}</div>
                  <div class="font-mono-code text-emerald-400">${gsT("Активна · 2 мин назад")}</div>
                </div>
                <div class="px-2.5 py-1.5 rounded bg-[#0A0E14] border border-slate-800 text-[10px]">
                  <span class="text-slate-500 block">${gsT("Роль доступа")}</span>
                  <span class="font-mono-code text-slate-200">${gsT("Supervisor · Полный")}</span>
                </div>
              </div>
            </aside>

            <div class="col-span-9 p-3.5 flex flex-col justify-between gap-2.5">
              <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                <div class="flex items-center gap-1.5 text-[10px]">
                  <span class="px-2 py-1 rounded bg-slate-800 text-white font-medium">${gsT("Все (48)")}</span>
                  <span class="px-2 py-1 rounded bg-[#111822] text-slate-400">${gsT("В пути (18)")}</span>
                  <span class="px-2 py-1 rounded bg-[#111822] text-slate-400">${gsT("Проверка (06)")}</span>
                  <span class="px-2 py-1 rounded bg-[#111822] text-slate-400">${gsT("Отгружено (24)")}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="px-2.5 py-1 rounded bg-[#111822] border border-slate-800 font-mono-code text-[10px] text-slate-400">${gsT("Поиск по ID...")}</span>
                  <span class="px-2.5 py-1 rounded bg-emerald-600 text-white text-[10px] font-medium">${gsT("+ Поставка")}</span>
                </div>
              </div>

              <div class="grid grid-cols-4 gap-2 text-[10px]">
                <div class="px-2.5 py-2 rounded bg-[#111822] border border-slate-800">
                  <span class="text-slate-400 block">${gsT("Активные рейсы")}</span>
                  <span class="text-sm font-bold text-white font-mono-code">24</span>
                </div>
                <div class="px-2.5 py-2 rounded bg-[#111822] border border-slate-800">
                  <span class="text-slate-400 block">${gsT("На согласовании")}</span>
                  <span class="text-sm font-bold text-amber-400 font-mono-code">06</span>
                </div>
                <div class="px-2.5 py-2 rounded bg-[#111822] border border-slate-800">
                  <span class="text-slate-400 block">${gsT("Отгружено в срок")}</span>
                  <span class="text-sm font-bold text-emerald-400 font-mono-code">98.4%</span>
                </div>
                <div class="px-2.5 py-2 rounded bg-[#111822] border border-slate-800">
                  <span class="text-slate-400 block">${gsT("Резерв склада")}</span>
                  <span class="text-sm font-bold text-sky-400 font-mono-code">${gsT("142 поз.")}</span>
                </div>
              </div>

              <div class="rounded bg-[#111822] border border-slate-800 overflow-hidden text-[11px] flex-1 flex flex-col">
                <div class="px-3 py-1.5 bg-[#151E2B] border-b border-slate-800 grid grid-cols-12 font-mono-code text-[10px] text-slate-400">
                  <span class="col-span-2">${gsT("Код")}</span>
                  <span class="col-span-5">${gsT("Номенклатура и заказчик")}</span>
                  <span class="col-span-2">${gsT("Срок")}</span>
                  <span class="col-span-3 text-right">${gsT("Статус")}</span>
                </div>
                <div class="divide-y divide-slate-800/80 flex-1 flex flex-col">
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-412</span>
                    <span class="col-span-5 text-white truncate">${gsT("Серверные стойки · ТехноПарк")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">${gsT("Сегодня")}</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono-code text-[10px]">${gsT("Отгружен")}</span></span>
                  </div>
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-415</span>
                    <span class="col-span-5 text-white truncate">${gsT("Узлы телеметрии · Альфа-С")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">${gsT("Завтра")}</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono-code text-[10px]">${gsT("Проверка")}</span></span>
                  </div>
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-418</span>
                    <span class="col-span-5 text-white truncate">${gsT("Кабельные трассы · НордСтрой")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">04.12</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono-code text-[10px]">${gsT("В пути")}</span></span>
                  </div>
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-421</span>
                    <span class="col-span-5 text-white truncate">${gsT("Шкафы автоматики · Вектор")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">06.12</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-slate-700/60 text-slate-300 font-mono-code text-[10px]">${gsT("Комплектация")}</span></span>
                  </div>
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-425</span>
                    <span class="col-span-5 text-white truncate">${gsT("Крепёж и кабель · Склад №2")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">07.12</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono-code text-[10px]">${gsT("В пути")}</span></span>
                  </div>
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-428</span>
                    <span class="col-span-5 text-white truncate">${gsT("Компоненты АСУ · Заказчик B")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">08.12</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono-code text-[10px]">${gsT("Проверка")}</span></span>
                  </div>
                  <div class="px-3 py-1.5 grid grid-cols-12 items-center gap-2 flex-1">
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-300">#ORD-431</span>
                    <span class="col-span-5 text-white truncate">${gsT("Распределители · Заказчик C")}</span>
                    <span class="col-span-2 font-mono-code text-[10px] text-slate-400">09.12</span>
                    <span class="col-span-3 text-right"><span class="px-2 py-0.5 rounded bg-slate-700/60 text-slate-300 font-mono-code text-[10px]">${gsT("Комплектация")}</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `,
    },
  ];

  const BASE_CANVAS_WIDTH = 820;
  const BASE_CANVAS_HEIGHT = 460;
  let currentProjectIndex = 0;
  let switchTimer = null;

  const categorySelectedIndex = {
    sites: 0,
    ecommerce: 2,
    redesign: 3,
    systems: 4,
  };
  let categoryThumbCards = {};

  // Единое масштабирование холста (820x460): 'fill' для основного окна без чёрных полос, 'contain' для миниатюр
  function applyCanvasScale(hostEl, unitEl, fitMode) {
    if (!hostEl || !unitEl) return;
    const w = hostEl.clientWidth;
    const h = hostEl.clientHeight;
    if (!w || !h) return;

    const scaleX = w / BASE_CANVAS_WIDTH;
    const scaleY = h / BASE_CANVAS_HEIGHT;
    const scale = fitMode === "fill" ? scaleX : Math.min(scaleX, scaleY);
    const canvasHeight = fitMode === "fill" ? h / scale : BASE_CANVAS_HEIGHT;
    unitEl.style.setProperty("--canvas-scale", String(scale));
    unitEl.style.setProperty("--canvas-height", `${canvasHeight}px`);
  }

  function recalculateAllCanvasScales() {
    applyCanvasScale(
      document.getElementById("mainScaleHost"),
      document.getElementById("mainCanvasUnit"),
      "fill",
    );

    Object.values(categoryThumbCards).forEach((cardEl) => {
      const host = cardEl.querySelector(".thumb-preview-frame");
      const unit = cardEl.querySelector(".demo-canvas-unit");
      applyCanvasScale(host, unit, "contain");
    });
  }

  function renderProjectInfo(root, prj) {
    const field = (id) => root.querySelector(`[id="${id}"], [data-probe-field="${id}"]`);
    field("infoCategory").textContent = prj.categoryLabel;

    field("infoTitle").textContent = prj.title;
    field("infoSummary").textContent = prj.summary;

    const featList = field("infoFeatures");
    featList.replaceChildren();
    prj.features.forEach((f) => {
      const li = document.createElement("li");
      li.className = "flex items-start gap-2";
      const dot = document.createElement("span");
      dot.className = "text-[#EF4444] shrink-0";
      dot.textContent = "•";
      const txt = document.createElement("span");
      txt.textContent = f;
      li.append(dot, txt);
      featList.appendChild(li);
    });

    const stackBox = field("infoStack");
    stackBox.replaceChildren();
    prj.stack.forEach((s) => {
      const tag = document.createElement("span");
      tag.className = "px-2 py-0.5 rounded bg-[#070709] border border-[var(--border-subtle)]";
      tag.textContent = s;
      stackBox.appendChild(tag);
    });
  }

  // Расчёт максимальной высоты контента правой карточки среди всех 5 проектов, чтобы блоки не прыгали
  let measuredInfoWidth = 0;
  function syncMaxCardHeight(force = false) {
    const bodyEl = document.getElementById("infoBodyContent");
    if (!bodyEl) return;

    const currentWidth = bodyEl.getBoundingClientRect().width;
    if (!currentWidth || (!force && Math.abs(measuredInfoWidth - currentWidth) < 0.5)) return;
    measuredInfoWidth = currentWidth;

    const probe = bodyEl.cloneNode(true);
    probe.removeAttribute("id");
    probe.querySelectorAll("[id]").forEach((el) => {
      el.dataset.probeField = el.id;
      el.removeAttribute("id");
    });
    probe.setAttribute("aria-hidden", "true");
    probe.inert = true;
    probe.style.position = "fixed";
    probe.style.left = "-9999px";
    probe.style.top = "0";
    probe.style.width = `${currentWidth}px`;
    probe.style.minHeight = "0";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    document.getElementById("projects").appendChild(probe);

    let maxHeight = 0;
    projectsData.forEach((prj) => {
      renderProjectInfo(probe, prj);

      maxHeight = Math.max(maxHeight, Math.ceil(probe.getBoundingClientRect().height));
    });

    probe.remove();

    if (maxHeight > 0) {
      bodyEl.style.setProperty("--info-body-min-h", `${maxHeight}px`);
    }
  }

  // Однократная сборка 4-колоночной сетки визуальных миниатюр
  function initThumbnailsStrip() {
    const strip = document.getElementById("thumbnailsStrip");
    strip.replaceChildren();
    categoryThumbCards = {};

    CATEGORY_ORDER.forEach((catKey) => {
      const prjIdx = categorySelectedIndex[catKey];
      const prj = projectsData[prjIdx];

      const btn = document.createElement("button");
      btn.type = "button";

      btn.id = `thumb-cat-${catKey}`;
      btn.setAttribute("aria-pressed", String(catKey === projectsData[currentProjectIndex].category));
      btn.className = "thumb-card rounded-xl overflow-hidden flex flex-col justify-between cursor-pointer";
      btn.addEventListener("click", () => {
        selectProjectByIndex(categorySelectedIndex[catKey], false);
      });

      const previewFrame = document.createElement("div");
      previewFrame.className = "thumb-preview-frame";
      previewFrame.setAttribute("aria-hidden", "true");
      previewFrame.inert = true;

      const miniUnit = document.createElement("div");
      miniUnit.className = "demo-canvas-unit";
      miniUnit.innerHTML = prj.renderCanvas(false);
      previewFrame.appendChild(miniUnit);

      const metaBox = document.createElement("div");
      metaBox.className = "thumb-meta px-3 py-2 flex items-center justify-between gap-2 min-w-0";

      const textWrap = document.createElement("div");
      textWrap.className = "min-w-0";

      const brandEl = document.createElement("div");
      brandEl.className = "thumb-brand font-mono-code text-[11px] font-semibold text-[#F8FAFC] truncate";
      brandEl.textContent = prj.brand;

      const subEl = document.createElement("div");
      subEl.className = "thumb-sub text-[11px] text-[#94A3B8] truncate";
      subEl.textContent = prj.shortTitle;

      textWrap.append(brandEl, subEl);

      const catBadge = document.createElement("span");
      catBadge.className = "thumb-cat-tag font-mono-code text-[10px] text-[#64748B] shrink-0";
      const catItems = projectsData.filter((p) => p.category === catKey);
      catBadge.textContent = catItems.length > 1 ? `1/${catItems.length}` : prj.categoryLabel;
      catBadge.dataset.variants = String(catItems.length > 1);

      metaBox.append(textWrap, catBadge);
      btn.append(previewFrame, metaBox);
      strip.appendChild(btn);
      btn.dataset.projectId = prj.id;
      categoryThumbCards[catKey] = btn;
    });

    recalculateAllCanvasScales();
  }

  function updateCategoryThumbnail(prjIdx) {
    const prj = projectsData[prjIdx];
    const cardEl = categoryThumbCards[prj.category];
    if (!cardEl || cardEl.dataset.projectId === prj.id) return;
    cardEl.dataset.projectId = prj.id;

    const miniUnit = cardEl.querySelector(".demo-canvas-unit");
    const brandEl = cardEl.querySelector(".thumb-brand");
    const subEl = cardEl.querySelector(".thumb-sub");
    const tagEl = cardEl.querySelector(".thumb-cat-tag");

    if (miniUnit) {
      miniUnit.innerHTML = prj.renderCanvas(false);
      applyCanvasScale(cardEl.querySelector(".thumb-preview-frame"), miniUnit, "contain");
    }
    if (brandEl) brandEl.textContent = prj.brand;
    if (subEl) subEl.textContent = prj.shortTitle;

    const catItems = projectsData.filter((p) => p.category === prj.category);
    if (tagEl && catItems.length > 1) {
      const pos = catItems.findIndex((p) => p.id === prj.id) + 1;
      tagEl.textContent = `${pos}/${catItems.length}`;
    }
  }

  function syncThumbnailsState(activeCatKey) {
    CATEGORY_ORDER.forEach((catKey) => {
      const btn = categoryThumbCards[catKey];
      if (btn) {
        btn.setAttribute("aria-pressed", String(catKey === activeCatKey));
      }
    });
  }

  function updateVariantButton(btn, selected) {
    btn.setAttribute("aria-pressed", String(selected));
    btn.className = `px-2 py-0.5 rounded font-mono-code text-[10px] transition-colors cursor-pointer ${selected ? "bg-[#15171E] text-[#F8FAFC] border border-[#EF4444]/50" : "text-[#94A3B8] hover:text-[#F8FAFC] border border-transparent"}`;
  }

  function renderCategoryVariantsSwitch(activePrj) {
    const wrap = document.getElementById("categoryVariantsSwitch");
    const catItems = projectsData
      .map((item, globalIdx) => ({ item, globalIdx }))
      .filter((entry) => entry.item.category === activePrj.category);

    if (catItems.length <= 1) {
      wrap.classList.add("hidden");
      wrap.classList.remove("inline-flex");
      wrap.replaceChildren();
      return;
    }

    wrap.classList.remove("hidden");
    wrap.classList.add("inline-flex");
    if (wrap.dataset.category === activePrj.category && wrap.children.length === catItems.length) {
      Array.from(wrap.children).forEach((btn) =>
        updateVariantButton(btn, Number(btn.dataset.index) === currentProjectIndex),
      );
      return;
    }
    wrap.dataset.category = activePrj.category;
    wrap.replaceChildren();

    catItems.forEach(({ item, globalIdx }) => {
      const isCurrent = item.id === activePrj.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.index = String(globalIdx);
      updateVariantButton(btn, isCurrent);
      btn.textContent = item.brand;
      btn.addEventListener("click", () => selectProjectByIndex(globalIdx, false));
      wrap.appendChild(btn);
    });
  }

  function syncCategoryButtons(catKey) {
    CATEGORY_ORDER.forEach((key) => {
      const btn = document.getElementById("cat-btn-" + key);
      if (btn) {
        btn.setAttribute("aria-pressed", String(key === catKey));
      }
    });
  }

  function selectCategory(catKey) {
    const idx = categorySelectedIndex[catKey];
    if (typeof idx === "number") {
      selectProjectByIndex(idx, false);
    }
  }

  function stepAllProjects(delta) {
    const nextIdx = (currentProjectIndex + delta + projectsData.length) % projectsData.length;
    selectProjectByIndex(nextIdx, false);
  }

  function selectProjectByIndex(idx, immediate) {
    if (idx < 0 || idx >= projectsData.length) return;
    currentProjectIndex = idx;
    const prj = projectsData[idx];

    categorySelectedIndex[prj.category] = idx;
    updateCategoryThumbnail(idx);
    syncCategoryButtons(prj.category);
    syncThumbnailsState(prj.category);
    renderCategoryVariantsSwitch(prj);

    document.getElementById("projectStepCounter").textContent =
      `${String(idx + 1).padStart(2, "0")}/${String(projectsData.length).padStart(2, "0")}`;

    const viewport = document.getElementById("previewViewport");
    const aside = document.getElementById("projectInfoAside");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    clearTimeout(switchTimer);

    const renderActiveProject = () => {
      const activePrj = projectsData[currentProjectIndex];

      document.getElementById("previewProductTitle").textContent = activePrj.headerTitle;
      document.getElementById("previewBadge").textContent = activePrj.badge;

      const mainUnit = document.getElementById("mainCanvasUnit");
      mainUnit.innerHTML = activePrj.renderCanvas(true);
      applyCanvasScale(document.getElementById("mainScaleHost"), mainUnit, "fill");

      renderProjectInfo(document.getElementById("infoBodyContent"), activePrj);

      if (activePrj.id === "vektor-cargo") {
        bindVektorCompareSlider();
      }

      viewport.classList.remove("is-switching");
      aside.classList.remove("is-switching");
    };

    if (immediate || reduced) {
      renderActiveProject();
    } else {
      viewport.classList.add("is-switching");
      aside.classList.add("is-switching");
      switchTimer = setTimeout(renderActiveProject, 90);
    }
  }

  function bindVektorCompareSlider() {
    const container = document.getElementById("vcCompareContainer");
    const divider = document.getElementById("vcDivider");
    if (!container || !divider) return;

    let splitPct = 50;
    let isDragging = false;

    function setSplit(nextPct) {
      splitPct = Math.max(0, Math.min(100, nextPct));
      container.style.setProperty("--split", `${splitPct}%`);
      divider.setAttribute("aria-valuenow", String(Math.round(splitPct)));
    }

    function updateFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }

    divider.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      e.preventDefault();
      divider.focus({ preventScroll: true });
      isDragging = true;
      divider.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    divider.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    const stopDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (divider.hasPointerCapture(e.pointerId)) {
        divider.releasePointerCapture(e.pointerId);
      }
    };

    divider.addEventListener("pointerup", stopDrag);
    divider.addEventListener("pointercancel", stopDrag);
    divider.addEventListener("lostpointercapture", () => {
      isDragging = false;
    });

    divider.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 10 : 5;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplit(splitPct - step);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplit(splitPct + step);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSplit(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setSplit(100);
      }
    });
  }

  let layoutFrame = 0;
  let forceMeasure = false;
  function scheduleLayout(force = false) {
    forceMeasure = forceMeasure || force;
    if (layoutFrame) return;
    layoutFrame = requestAnimationFrame(() => {
      layoutFrame = 0;
      syncMaxCardHeight(forceMeasure);
      forceMeasure = false;
      recalculateAllCanvasScales();
    });
  }
  if ("ResizeObserver" in window) {
    const scaleObserver = new ResizeObserver(() => scheduleLayout());
    scaleObserver.observe(document.getElementById("mainScaleHost"));
    scaleObserver.observe(document.getElementById("thumbnailsStrip"));
    scaleObserver.observe(document.getElementById("infoBodyContent"));
  }
  window.addEventListener("resize", () => scheduleLayout(), { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => scheduleLayout(true));
  window.addEventListener("load", () => scheduleLayout(true), { once: true });

  gsRegisterSearchEntries(
    projectsData.map((prj, idx) => ({
      title: prj.title,
      kind: gsT("Демо"),
      section: "projects",
      keywords: [prj.shortTitle, prj.categoryLabel, prj.summary, ...prj.features, ...prj.stack].join(" "),
      select: () => {
        selectProjectByIndex(idx, true);
        return document.getElementById("infoTitle");
      },
    })),
  );

  initThumbnailsStrip();
  selectProjectByIndex(0, true);
  scheduleLayout(true);

  return {
    gsSelectProjectCategory: selectCategory,
    gsStepAllProjects: stepAllProjects,
    gsHandleDemoImageError,
  };
}
