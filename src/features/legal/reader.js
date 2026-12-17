export function mountReader(docs, lang, slug) {
  const legalUrl = (name = "documents") => "/" + lang + "/legal/" + (name === "documents" ? "" : name + "/");
  const $ = (s) => document.querySelector(s);
  const E = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const T = (ru, en) => (lang === "en" ? en : ru);
  const icons = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',
    print: '<path d="M6 9V3h12v6M6 17H4V9h16v8h-2M6 14h12v7H6z"/>',
    doc: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  };
  const I = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[n]}</svg>`;
  let current = "documents",
    activeDoc = null,
    toastTimer,
    scrollQueued = false,
    hovered = "",
    activeSection = "",
    searchQuery = "",
    searchIndex = -1,
    searchHits = [],
    printState = null;
  const settings = { mode: "accordion", font: 1, opened: {} };
  try {
    const saved = JSON.parse(localStorage.getItem("gs.legal.reader.v3") || "null");
    if (saved) {
      settings.mode = saved.mode === "full" ? "full" : "accordion";
      settings.font = [0, 1, 2].includes(saved.font) ? saved.font : 1;
      settings.opened = saved.opened && typeof saved.opened === "object" ? saved.opened : {};
    }
  } catch {}
  const persist = () => {
    try {
      localStorage.setItem("gs.legal.reader.v3", JSON.stringify(settings));
    } catch {}
  };
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sections = (d) => d.entries.map((e, i) => ({ e, i })).filter((x) => x.e.kind === "h2");
  const openIds = (d) => {
    const ids = sections(d).map(({ e, i }) => sectionId(e, i));
    const s = settings.opened[d.slug];
    return Array.isArray(s) ? s.filter((id) => ids.includes(id)) : ids.slice(0, 1);
  };
  const title = (d) => T(d.title, d.en),
    desc = (d) => T(d.desc, d.descen);
  const label = () => T("Документы", "Legal documents");
  function route() {
    return [slug, location.hash.slice(1)];
  }
  function navGroup(list) {
    return list
      .map(
        (d) =>
          `<a href="${legalUrl(d.slug)}" ${d.slug === current ? 'aria-current="page"' : ""}><span class="mono">${E(d.code)}</span><span>${E(title(d))}</span></a>`,
      )
      .join("");
  }
  function mobileNav() {
    return `<label class="mobile-nav"><span class="muted">${T("Перейти к документу", "Select document")}</span><select id="doc-select"><option value="documents" ${current === "documents" ? "selected" : ""}>${label()}</option>${[
      false,
    ]
      .map(
        (draft) =>
          `<optgroup label="${draft ? T("Проекты договорных условий", "Draft contract terms") : T("Публичные документы", "Public documents")}">${docs
            .filter((d) => d.draft === draft)
            .map(
              (d) =>
                `<option value="${d.slug}" ${d.slug === current ? "selected" : ""}>${E(d.code + " · " + title(d))}</option>`,
            )
            .join("")}</optgroup>`,
      )
      .join("")}</select></label>`;
  }
  function rows(draft) {
    return docs
      .filter((d) => d.draft === draft)
      .map(
        (d) =>
          `<a class="doc-row" href="${legalUrl(d.slug)}"><span class="code">${E(d.code)}</span><div><h3>${E(title(d))}</h3><p>${E(desc(d))}</p></div><span class="tail"><span class="mono">${E(d.date)}</span>${I("arrow")}</span></a>`,
      )
      .join("");
  }
  function mapBranch(draft) {
    const list = docs.filter((d) => d.draft === draft);
    return `<div class="map-branch"><h3>${draft ? T("Пакет B · Проекты", "Package B · Drafts") : T("Публичные", "Public")} <span>${String(list.length).padStart(2, "0")}</span></h3>${list.map((d) => `<a class="map-link" href="${legalUrl(d.slug)}"><span class="mono">${E(d.code)}</span><span>${E(title(d))}</span></a>`).join("")}</div>`;
  }
  function index() {
    return `<section class="legal-hero"><div class="hero-copy"><div class="eyebrow">GROWTH SPOT / LEGAL CENTER</div><h1>${T("Документы и правовая информация", "Legal documents & information")}</h1><p class="intro">${T("Условия сотрудничества, обработка данных, расчёты и реквизиты исполнителя. Все документы собраны в одном месте.", "Service terms, personal data processing, payments and business details in one place.")}</p><div class="row"><button class="btn primary" id="browse-docs">${T("Найти документ", "Find a document")} ${I("arrow")}</button><a class="btn" href="${legalUrl("requisites")}">${T("Реквизиты", "Business details")}</a></div><p class="hero-caption">${T("Сохранённые редакции документов. Перед публикацией требуется актуализация.", "Archived editions. Review required before publication.")}</p></div><div class="doc-map"><div class="map-head"><h2>${T("Структура документов", "Document structure")}</h2><span class="mono">${docs.length} ${T("док.", "docs")}</span></div><div class="map-root">${I("doc")} Growth Spot</div><svg class="map-wires" viewBox="0 0 400 28" preserveAspectRatio="none" aria-hidden="true"><path d="M200 0V13H105V28M200 13H308V28"/></svg><div class="map-columns">${mapBranch(false)}</div><div class="map-caption">${T("Выберите документ на схеме, чтобы открыть его текст и редакцию.", "Select a document to open its text and edition.")}</div></div></section><div class="catalog-head" id="catalog"><div><h2>${T("Реестр документов", "Document register")}</h2><p>${T("Поиск по названию, коду или описанию", "Search by title, code or description")}</p></div><label class="search">${I("search")}<input id="catalog-search" type="search" aria-label="${T("Поиск документов", "Find documents")}" placeholder="${T("Например: ПЛ-01 или данные", "e.g. privacy or ПЛ-01")}"></label></div><div class="catalog-grid">${[false].map((draft) => `<section class="catalog-group"><h3><span class="mono">${String(docs.filter((d) => d.draft === draft).length).padStart(2, "0")}</span>${draft ? T("Общие договорные положения", "General contract terms") : T("Публичные документы", "Public documents")}</h3><p class="group-note">${draft ? T("Проекты пакета B · применимость по реестру сделки.", "Package B drafts · applicability by agreement register.") : T("Сохранённые редакции от 05.10.2026.", "Archived editions dated 05 Oct 2026.")}</p><div class="doc-list" data-catalog-group="${draft}">${rows(draft)}</div><div class="catalog-empty" hidden>${T("Нет совпадений в этой группе", "No matches in this group")}</div></section>`).join("")}</div><p class="catalog-status" id="catalog-status" aria-live="polite">${T("Документов", "Documents")}: ${docs.length}</p><div class="catalog-footer"><div class="notice"><strong>${T("Прототип юридического раздела.", "Legal section prototype.")}</strong> ${T("Используются сохранённые редакции от 05.10.2026. Перед публикацией требуется актуализация.", "Archived editions dated 05 Oct 2026. Review required before publication.")}</div></div>${contact()}`;
  }
  function filterCatalog(q) {
    const key = q.trim().toLocaleLowerCase("ru");
    let count = 0;
    document.querySelectorAll("[data-catalog-group]").forEach((group) => {
      let n = 0;
      group.querySelectorAll(".doc-row").forEach((a) => {
        const d = docs.find((d) => a.pathname === legalUrl(d.slug));
        if (!d) return;
        const visible = [d.code, d.title, d.en, d.desc, d.descen]
          .join(" ")
          .toLocaleLowerCase("ru")
          .includes(key);
        a.hidden = !visible;
        if (visible) n++;
      });
      group.nextElementSibling.hidden = n !== 0;
      count += n;
    });
    $("#catalog-status").textContent =
      T("Найдено документов", "Documents found") + ": " + count + " / " + docs.length;
  }
  function contact() {
    return `<div class="contact-strip"><div><h2>${T("Вопросы по документам", "Questions about documents")}</h2><p>${T("Для обращения укажите код документа и его редакцию.", "Include the document code and edition in your enquiry.")}</p></div><a class="btn" href="mailto:hello@growth-spot.ru">hello@growth-spot.ru ${I("arrow")}</a></div>`;
  }
  function sectionId(e, i) {
    return e.kind === "h2" ? "section-" + (e.text.match(/^\d+/)?.[0] || i) : "clause-" + i;
  }
  function linkText(text) {
    return E(text)
      .replace(
        /https:\/\/growth-spot\.ru\/legal\/(offer|privacy|consent|payment|cookies|requisites)/g,
        (_, s) => `<a href="${legalUrl(s)}">https://growth-spot.ru/legal/${s}</a>`,
      )
      .replace(
        /support@growth-spot\.ru/g,
        '<a href="mailto:support@growth-spot.ru">support@growth-spot.ru</a>',
      );
  }
  function headingText(text) {
    let m = text.match(/^(\d+(?:\.\d+)*\.)\s*(.*)$/);
    return m ? `<span class="heading-number">${E(m[1])}</span>${E(m[2])}` : E(text);
  }
  function entryHtml(e, i) {
    const id = sectionId(e, i);
    return e.kind === "h3"
      ? `<div class="subheading" id="${id}"><h3>${headingText(e.text)}</h3><button class="clause-copy" data-copy-id="${id}" aria-label="${T("Копировать ссылку на подпункт", "Copy subsection link")}" title="${T("Копировать ссылку", "Copy link")}">${I("copy")}</button></div>`
      : `<p class="clause" id="${id}">${linkText(e.text)}</p>`;
  }
  function docContent(d) {
    const hs = sections(d),
      first = hs[0]?.i ?? d.entries.length,
      opened = new Set(openIds(d)),
      full = settings.mode === "full";
    return (
      (first
        ? `<div class="document-intro">${d.entries.slice(0, first).map(entryHtml).join("")}</div>`
        : "") +
      `<div class="reader-sections" data-mode="${settings.mode}" data-font="${settings.font}">${hs
        .map(({ e, i }, j) => {
          const id = sectionId(e, i),
            isOpen = full || opened.has(id),
            end = hs[j + 1]?.i ?? d.entries.length;
          return `<section class="reader-section${isOpen ? " is-open" : ""}" data-section="${id}"><div class="section-bar"><h2 id="${id}">${full ? `<span class="section-label">${headingText(e.text)}</span>` : `<button type="button" class="section-toggle" aria-expanded="${isOpen}" aria-controls="body-${id}" data-section-toggle="${id}"><span class="section-label">${headingText(e.text)}</span><svg class="icon chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>`}</h2><button class="clause-copy" data-copy-id="${id}" aria-label="${T("Копировать ссылку на раздел", "Copy section link")}" title="${T("Копировать ссылку", "Copy link")}">${I("copy")}</button></div><div class="section-body" id="body-${id}" ${isOpen ? "" : 'inert aria-hidden="true"'}><div class="section-clip"><div class="section-content">${d.entries
            .slice(i + 1, end)
            .map((entry, n) => entryHtml(entry, i + 1 + n))
            .join("")}</div></div></div></section>`;
        })
        .join("")}</div>`
    );
  }
  function readerTools() {
    return `<div class="reader-tools"><div class="reader-mode" role="group" aria-label="${T("Режим чтения", "Reading mode")}"><button data-mode="accordion" aria-pressed="${settings.mode === "accordion"}">${T("По разделам", "By section")}</button><button data-mode="full" aria-pressed="${settings.mode === "full"}">${T("Полный текст", "Full text")}</button></div><div class="reader-fold" ${settings.mode === "full" ? "hidden" : ""}><button class="tool-btn" id="open-all">${T("Раскрыть всё", "Expand all")}</button><button class="tool-btn" id="close-all">${T("Свернуть всё", "Collapse all")}</button></div><div class="reader-font" role="group" aria-label="${T("Размер текста", "Text size")}">${[0, 1, 2].map((n) => `<button data-font="${n}" aria-pressed="${settings.font === n}" aria-label="${T(["Мелкий текст", "Средний текст", "Крупный текст"][n], ["Small text", "Medium text", "Large text"][n])}">A<span>${["−", "", "+"][n]}</span></button>`).join("")}</div></div><div class="reader-count" id="reader-count" aria-live="polite"></div>`;
  }
  function docView(d) {
    const hs = d.entries.map((e, i) => ({ e, i })).filter((x) => x.e.kind === "h2");
    return `<div class="doc-cover"><div><div class="eyebrow">${E(d.code)} / ${d.draft ? T("ПРОЕКТ", "DRAFT") : T("СОХРАНЁННАЯ РЕДАКЦИЯ", "ARCHIVED EDITION")}</div><h1>${E(title(d))}</h1><p class="intro">${E(desc(d))}</p><div class="meta"><span>${T("Редакция", "Edition")}: <strong>${E(d.date)}</strong></span><span>${T("Язык оригинала", "Original language")}: <strong>RU</strong></span><span>${T("Разделов", "Sections")}: <strong>${hs.length}</strong></span></div><div class="row"><button class="btn" id="print-doc">${I("print")}${T("Печать / PDF", "Print / PDF")}</button><button class="btn" id="copy-link">${I("copy")}${T("Копировать ссылку", "Copy link")}</button><a class="btn" href="${legalUrl()}">${T("Все документы", "All documents")}</a></div></div><div class="edition-plate"><svg class="icon plate-icon" viewBox="0 0 24 24" aria-hidden="true">${icons.doc}</svg><div class="plate-code">${E(d.code)}</div><dl><div><dt>${T("Редакция", "Edition")}</dt><dd>${E(d.date)}</dd></div><div><dt>${T("Оригинал", "Original")}</dt><dd>RU</dd></div><div><dt>${T("Разделов", "Sections")}</dt><dd>${hs.length}</dd></div></dl></div></div><div class="notice"><strong>${d.draft ? T("Проект, не опубликован.", "Unpublished draft.") : T("Архивная редакция.", "Archived edition.")}</strong> ${d.draft ? T("Не является действующими условиями без согласования сторонами.", "Not effective terms without agreement by the parties.") : T("Текст сохранён из пакета B. Для новой платформы требуется проверка актуальности и соответствия фактическим процессам.", "Text preserved from Package B. Review against actual processes before use on the new platform.")}${lang === "en" ? " The legal text below is the original Russian version; no approved translation is available." : ""}</div>${readerTools()}<div class="doc-grid"><article class="document" lang="ru" data-font="${settings.font}" aria-label="${E(d.title)}">${d.scope ? `<p>${E(d.scope)}</p>` : ""}${docContent(d)}<div class="source-note">${T("Источник", "Source")}: Growth_Spot_Common_Conditions.pdf · ${T("стр.", "pp.")} ${E(d.source)} · ${E(d.date)}. ${T("Перенос текста из сохранённого файла, без юридической актуализации.", "Text transferred from the archived file, without legal updating.")}</div><div class="doc-end"><a href="${legalUrl()}">← ${T("Все документы", "All documents")}</a><a href="#">↑ ${T("К началу документа", "Back to top")}</a></div></article><aside class="toc" aria-label="${T("Оглавление", "Contents")}"><div class="toc-title">${T("Оглавление", "Contents")} <span class="mono" id="toc-position"></span></div><div class="toc-search"><label class="search">${I("search")}<input type="search" id="doc-search" placeholder="${T("Найти в документе", "Find in document")}" aria-label="${T("Поиск в документе", "Search document")}"></label><div class="search-nav" id="search-nav" hidden><button class="tool-btn" id="prev-match" aria-label="${T("Предыдущий результат", "Previous match")}">↑</button><span id="match-position" class="mono"></span><button class="tool-btn" id="next-match" aria-label="${T("Следующий результат", "Next match")}">↓</button></div><div class="search-results" id="search-results" aria-live="polite"></div></div><details id="toc-details" ${innerWidth > 1100 ? "open" : ""}><summary class="mobile-toc">${T("Разделы документа", "Document sections")} · ${hs.length}</summary><div class="toc-list">${hs.map(({ e, i }) => `<a data-toc="${sectionId(e, i)}" href="#${sectionId(e, i)}"><span class="toc-name">${E(e.text)}</span><span class="toc-dot" aria-hidden="true"></span></a>`).join("")}</div></details></aside></div>`;
  }
  function updateCount() {
    if (!activeDoc) return;
    const total = sections(activeDoc).length,
      opened = document.querySelectorAll(".reader-section.is-open").length;
    $("#reader-count").textContent =
      settings.mode === "full"
        ? T("Полный текст · ", "Full text · ") + total + T(" разделов", " sections")
        : T("Раскрыто разделов", "Expanded sections") + ": " + opened + " / " + total;
    const a = $("#open-all"),
      b = $("#close-all");
    if (a) a.disabled = opened === total;
    if (b) b.disabled = opened === 0;
  }
  function setOpen(id, value, { save = true } = {}) {
    const sec = document.querySelector(`[data-section="${id}"]`);
    if (!sec) return;
    sec.classList.toggle("is-open", value);
    sec.querySelector(".section-toggle")?.setAttribute("aria-expanded", String(value));
    const body = sec.querySelector(".section-body");
    body.inert = !value;
    if (value) body.removeAttribute("aria-hidden");
    else body.setAttribute("aria-hidden", "true");
    if (save && settings.mode === "accordion") {
      const ids = new Set(openIds(activeDoc));
      if (value) ids.add(id);
      else ids.delete(id);
      settings.opened[activeDoc.slug] = [...ids];
      persist();
    }
    document.querySelector(`[data-toc="${id}"]`)?.classList.toggle("is-expanded", value);
  }
  function setAll(value) {
    if (!activeDoc || settings.mode === "full") return;
    const ids = sections(activeDoc).map(({ e, i }) => sectionId(e, i));
    settings.opened[activeDoc.slug] = value ? ids : [];
    ids.forEach((id) => setOpen(id, value, { save: false }));
    persist();
    updateCount();
    queueScroll();
  }
  function setToc() {
    if (!activeDoc) return;
    document
      .querySelectorAll(".reader-section")
      .forEach((sec) =>
        document
          .querySelector(`[data-toc="${sec.dataset.section}"]`)
          ?.classList.toggle("is-expanded", sec.classList.contains("is-open")),
      );
    updateCount();
    updateToc();
  }
  function ensureToc(id) {
    const list = $(".toc-list"),
      a = document.querySelector(`[data-toc="${id}"]`);
    if (!list || !a || !list.clientHeight) return;
    const r = a.getBoundingClientRect(),
      l = list.getBoundingClientRect();
    if (r.top < l.top || r.bottom > l.bottom)
      list.scrollTo({
        top: list.scrollTop + r.top - l.top - (list.clientHeight - r.height) / 2,
        behavior: reduced() ? "instant" : "smooth",
      });
  }
  function updateToc() {
    if (!activeDoc) return;
    const hs = [...document.querySelectorAll(".section-bar h2")],
      line = ($(".header")?.offsetHeight || 72) + 36;
    let h = hs.filter((e) => e.getBoundingClientRect().top <= line).at(-1) || hs[0];
    if (!h) return;
    const id = h.id,
      changed = activeSection !== id;
    activeSection = id;
    document.querySelectorAll("[data-toc]").forEach((a) => {
      if (a.dataset.toc === id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    $("#toc-position").textContent =
      String(hs.indexOf(h) + 1).padStart(2, "0") + " / " + String(hs.length).padStart(2, "0");
    if (changed && !hovered) ensureToc(id);
  }
  function hoverSection(id) {
    if (hovered === id) return;
    document.querySelectorAll(".is-hovered").forEach((el) => el.classList.remove("is-hovered"));
    hovered = id;
    if (!id) return;
    document.querySelector(`[data-section="${id}"]`)?.classList.add("is-hovered");
    document.querySelector(`[data-toc="${id}"]`)?.classList.add("is-hovered");
    ensureToc(id);
  }
  function queueScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(() => {
        progress();
        updateToc();
        scrollQueued = false;
      });
    }
  }
  function jump(id, { openSection = true } = {}) {
    if (id && id !== "top") {
      const el = document.getElementById(id);
      if (el && /^(section|clause)-[0-9]+$/.test(id)) {
        const sec = el.closest(".reader-section");
        if (sec && openSection && !sec.classList.contains("is-open")) {
          sec.classList.add("no-motion");
          setOpen(sec.dataset.section, true);
          void sec.offsetHeight;
          sec.classList.remove("no-motion");
          updateCount();
        }
        el.scrollIntoView({ block: "start", behavior: reduced() ? "instant" : "smooth" });
        document.querySelector(".reading-target")?.classList.remove("reading-target");
        el.classList.add("reading-target");
        if (sec) ensureToc(sec.dataset.section);
        queueScroll();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    queueScroll();
  }
  function changeMode(mode) {
    if (!activeDoc || !["accordion", "full"].includes(mode) || settings.mode === mode) return;
    const anchor = activeSection;
    settings.mode = mode;
    persist();
    render({ keepAnchor: anchor });
    document.querySelector(`button[data-mode="${mode}"]`)?.focus({ preventScroll: true });
  }
  function render({ focus = false, keepAnchor = "" } = {}) {
    const [r, anchor] = route();
    if (r !== current) {
      searchQuery = "";
      searchIndex = -1;
      searchHits = [];
    }
    hovered = "";
    activeSection = "";
    current = r;
    activeDoc = docs.find((d) => d.slug === r) || null;
    document.documentElement.lang = lang;
    document.title = "Growth Spot — " + (activeDoc ? title(activeDoc) : label());
    $("#skip").textContent = T("К содержанию", "Skip to content");
    $("#context-label").textContent = label();
    $("#home-link").textContent = T("← На сайт", "← Website");
    $("#footer-note").textContent = T("© 2026 Growth Spot · Прототип", "© 2026 Growth Spot · Prototype");
    $("#foot-requisites").textContent = T("Реквизиты", "Legal details");
    document
      .querySelectorAll("[data-lang]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("#crumb").innerHTML =
      `<a href="/${lang}/">${T("Главная", "Home")}</a><span aria-hidden="true">›</span><a href="${legalUrl()}">${label()}</a>${activeDoc ? `<span aria-hidden="true">›</span><span>${E(activeDoc.code)}</span>` : ""}`;
    $("#side").innerHTML =
      `<div class="side-label">${T("Юридический раздел", "Legal center")}</div><a href="${legalUrl()}" ${!activeDoc ? 'aria-current="page"' : ""}>${T("Все документы", "All documents")}</a><div class="side-label">${T("Публичные документы", "Public documents")}</div>${navGroup(docs.filter((d) => !d.draft))}<div class="side-note">${T("Документы и поддержка", "Documents and support")}<br><a href="mailto:hello@growth-spot.ru">hello@growth-spot.ru</a></div>`;
    document.querySelector(".legal-layout").classList.toggle("is-index", !activeDoc);
    $("#main").innerHTML =
      mobileNav() + '<div class="enter">' + (activeDoc ? docView(activeDoc) : index()) + "</div>";
    if (focus) $("#main").focus({ preventScroll: true });
    setToc();
    if (activeDoc && searchQuery) {
      $("#doc-search").value = searchQuery;
      search(searchQuery);
    }
    jump(keepAnchor || anchor, { openSection: !keepAnchor });
    progress();
  }
  function progress() {
    const range = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform =
      "scaleX(" + (activeDoc && range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0) + ")";
  }
  function notify(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2800);
  }
  async function copy(id = "") {
    const url = new URL(location.href);
    url.hash = id;
    const value = url.href;
    try {
      await navigator.clipboard.writeText(value);
      notify(T("Ссылка скопирована", "Link copied"));
    } catch {
      notify(
        T("Не удалось скопировать. Используйте адресную строку.", "Could not copy. Use the address bar."),
      );
    }
  }
  function clearMarks() {
    document.querySelectorAll(".document mark").forEach((m) => {
      const p = m.parentNode;
      m.replaceWith(document.createTextNode(m.textContent));
      p.normalize();
    });
  }
  function markText(el, q) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.parentElement.closest("button.clause-copy, .chevron")
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      let t = n.nodeValue,
        low = t.toLocaleLowerCase("ru"),
        idx = low.indexOf(q);
      if (idx < 0) continue;
      const frag = document.createDocumentFragment();
      let from = 0;
      while (idx >= 0) {
        frag.append(t.slice(from, idx));
        let m = document.createElement("mark");
        m.textContent = t.slice(idx, idx + q.length);
        frag.append(m);
        from = idx + q.length;
        idx = low.indexOf(q, from);
      }
      frag.append(t.slice(from));
      n.replaceWith(frag);
    }
  }
  function search(q) {
    const out = $("#search-results");
    if (!out || !activeDoc) return;
    searchQuery = q;
    q = q.trim().toLocaleLowerCase("ru");
    searchIndex = -1;
    searchHits = [];
    clearMarks();
    $("#search-nav").hidden = true;
    if (!q) {
      out.innerHTML = "";
      return;
    }
    const result = activeDoc.entries
      .map((e, i) => ({ e, i }))
      .filter(({ e }) => e.text.toLocaleLowerCase("ru").includes(q));
    searchHits = result.map(({ e, i }) => sectionId(e, i));
    for (const id of searchHits) {
      const el = document.getElementById(id);
      if (el && /^(section|clause)-[0-9]+$/.test(id)) markText(el, q);
    }
    $("#search-nav").hidden = !result.length;
    $("#match-position").textContent = "0 / " + result.length;
    out.innerHTML =
      `<small>${T("Найдено фрагментов", "Matching passages")}: ${result.length}${result.length > 25 ? " · " + T("первые 25", "first 25") : ""}</small>` +
      result
        .slice(0, 25)
        .map(({ e, i }) => {
          let pos = e.text.toLocaleLowerCase("ru").indexOf(q),
            start = Math.max(0, pos - 35),
            end = Math.min(e.text.length, pos + q.length + 95);
          return `<a data-result="${sectionId(e, i)}" href="#${sectionId(e, i)}">${E((start ? "…" : "") + e.text.slice(start, end) + (end < e.text.length ? "…" : ""))}</a>`;
        })
        .join("");
  }
  function selectMatch(i) {
    if (!searchHits.length) return;
    searchIndex = (i + searchHits.length) % searchHits.length;
    $("#match-position").textContent = searchIndex + 1 + " / " + searchHits.length;
    document
      .querySelectorAll("[data-result]")
      .forEach((a) => a.classList.toggle("current-result", a.dataset.result === searchHits[searchIndex]));
    const hash = "#" + searchHits[searchIndex];
    if (location.hash === hash) jump(searchHits[searchIndex]);
    else location.hash = hash;
  }
  window.addEventListener("hashchange", () => {
    const [r, a] = route();
    if (r === current && activeDoc) {
      jump(a);
      return;
    }
    render({ focus: true });
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b?.dataset.lang) {
      location.assign(
        "/" +
          b.dataset.lang +
          location.pathname.slice(3) +
          (activeSection ? "#" + activeSection : location.hash),
      );
      return;
    }
    if (b?.dataset.mode) {
      changeMode(b.dataset.mode);
      return;
    }
    if (b?.dataset.font !== undefined && b?.dataset.font) {
      settings.font = Number(b.dataset.font);
      persist();
      $(".document").dataset.font = settings.font;
      $(".reader-sections").dataset.font = settings.font;
      document
        .querySelectorAll("button[data-font]")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      queueScroll();
      return;
    }
    if (b?.dataset.sectionToggle) {
      const id = b.dataset.sectionToggle;
      setOpen(id, b.getAttribute("aria-expanded") !== "true");
      updateCount();
      queueScroll();
      return;
    }
    if (b?.dataset.copyId) {
      copy(b.dataset.copyId);
      return;
    }
    if (b?.id === "open-all") {
      setAll(true);
      return;
    }
    if (b?.id === "close-all") {
      setAll(false);
      return;
    }
    if (b?.id === "prev-match") {
      selectMatch(searchIndex < 0 ? searchHits.length - 1 : searchIndex - 1);
      return;
    }
    if (b?.id === "next-match") {
      selectMatch(searchIndex + 1);
      return;
    }
    if (b?.id === "browse-docs") {
      const input = $("#catalog-search");
      input?.focus({ preventScroll: true });
      $("#catalog")?.scrollIntoView({ block: "start", behavior: reduced() ? "instant" : "smooth" });
    }
    if (b?.id === "print-doc") window.print();
    if (b?.id === "copy-link") copy();
    const a = e.target.closest('a[href^="#"]');
    if (a?.id === "skip") {
      e.preventDefault();
      $("#main").focus();
      return;
    }
    if (a?.dataset.result) {
      e.preventDefault();
      selectMatch(searchHits.indexOf(a.dataset.result));
      return;
    }
    if (a && a.hash === location.hash) {
      const [, id] = route();
      if (a.hash === "#main") return;
      e.preventDefault();
      jump(id);
    }
  });
  document.addEventListener("pointerover", (e) => {
    const sec = e.target.closest("[data-section]"),
      a = e.target.closest("[data-toc]");
    if (sec || a) hoverSection(sec?.dataset.section || a.dataset.toc);
  });
  document.addEventListener("pointerout", (e) => {
    const el = e.target.closest("[data-section],[data-toc]");
    if (el && !el.contains(e.relatedTarget)) hoverSection("");
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "doc-select") location.assign(legalUrl(e.target.value));
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "doc-search") search(e.target.value);
    if (e.target.id === "catalog-search") filterCatalog(e.target.value);
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.id === "doc-search" && e.key === "Enter") {
      e.preventDefault();
      selectMatch(e.shiftKey ? (searchIndex < 0 ? searchHits.length - 1 : searchIndex - 1) : searchIndex + 1);
    }
  });
  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", () => {
    let d = $("#toc-details");
    if (d && innerWidth > 1100) d.open = true;
    queueScroll();
  });
  document.addEventListener("transitionend", (e) => {
    if (e.target.classList.contains("section-body")) queueScroll();
  });
  render();
}
