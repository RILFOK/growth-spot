import { detectContactChannel as parseContact } from "@/shared/contact";
import { sendRequest } from "./send-request";
export function initContact({ gsT, gsLocale, mail }) {
  const MAX_FILES = 5;
  const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;
  const MAX_TOTAL_FILE_BYTES = MAX_FILES * MAX_FILE_SIZE_BYTES;
  const FILE_TYPES = {
    pdf: ["application/pdf"],
    docx: [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/zip",
      "application/x-zip-compressed",
    ],
    fig: ["application/x-figma", "application/x-fig", "application/zip", "application/x-zip-compressed"],
    zip: ["application/zip", "application/x-zip-compressed", "application/x-compressed"],
    png: ["image/png"],
  };
  let selectedFiles = [];

  // 1. Необязательный выбор направления
  function toggleDirection(btn, label) {
    const wasActive = btn.getAttribute("aria-pressed") === "true";
    document
      .querySelectorAll("#contacts .dir-card")
      .forEach((el) => el.setAttribute("aria-pressed", "false"));

    const input = document.getElementById("directionInput");
    if (wasActive) {
      input.value = "";
    } else {
      btn.setAttribute("aria-pressed", "true");
      input.value = gsT(label);
    }
    invalidatePreview();
    syncTerminalTelemetry();
  }

  // 2. Автоопределение канала связи (Telegram / Email / Телефон)
  function detectContactChannel(raw) {
    const channel = parseContact(raw);
    return channel && { ...channel, label: gsT(channel.label) };
  }
  function isNameValid() {
    return document.getElementById("contactName").value.trim().length >= 2;
  }

  function validateNameField() {
    const input = document.getElementById("contactName");
    const hint = document.getElementById("nameErrorHint");
    const valid = isNameValid();

    input.classList.toggle("is-valid", valid);
    input.classList.toggle("is-invalid", !valid);
    input.setAttribute("aria-invalid", String(!valid));

    if (valid) {
      hint.classList.add("hidden");
    } else {
      hint.textContent = gsT("Укажите ваше имя (минимум 2 символа)");
      hint.classList.remove("hidden");
    }
    return valid;
  }

  function validateContactField() {
    const input = document.getElementById("contactValue");
    const hint = document.getElementById("contactErrorHint");
    const badge = document.getElementById("detectedChannelBadge");
    const hiddenChannel = document.getElementById("detectedChannelInput");
    const val = input.value.trim();

    const detected = detectContactChannel(val);

    if (detected) {
      hiddenChannel.value = detected.label;
      badge.textContent = `${gsT("Канал: ")}${detected.label}`;
      badge.classList.add("is-detected");
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      input.setAttribute("aria-invalid", "false");
      hint.classList.add("hidden");
      return true;
    }

    hiddenChannel.value = "";
    badge.classList.remove("is-detected");

    if (!val) {
      badge.textContent = gsT("Авто: Telegram / Email / Тел.");
      input.classList.remove("is-valid");
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      hint.textContent = gsT("Укажите @username в Telegram, email или номер телефона");
      hint.classList.remove("hidden");
      return false;
    }

    if (val.includes("@") && !val.startsWith("@")) {
      badge.textContent = gsT("Определяется: Email...");
    } else if (val.startsWith("@") || val.toLowerCase().includes("t.me")) {
      badge.textContent = gsT("Определяется: Telegram...");
    } else if (/^[\+\d]/.test(val)) {
      badge.textContent = gsT("Определяется: Телефон...");
    } else {
      badge.textContent = gsT("Авто: Telegram / Email / Тел.");
    }

    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    hint.textContent = gsT("Введите корректный @username, email или номер телефона (от 10 цифр)");
    hint.classList.remove("hidden");
    return false;
  }

  function isTaskValid() {
    return document.getElementById("contactTask").value.trim().length > 0;
  }

  function validateTaskField() {
    const textarea = document.getElementById("contactTask");
    const hint = document.getElementById("taskErrorHint");
    const valid = isTaskValid();

    textarea.classList.toggle("is-valid", valid);
    textarea.classList.toggle("is-invalid", !valid);
    textarea.setAttribute("aria-invalid", String(!valid));

    if (valid) {
      hint.classList.add("hidden");
    } else {
      hint.textContent = gsT("Кратко опишите вашу задачу");
      hint.classList.remove("hidden");
    }
    return valid;
  }

  // При клике по чекбоксу: только скрываем ошибку, если он отмечен (показываем ошибку строго при submit)
  function onConsentChange(type) {
    if (type === "privacy") {
      const cb = document.getElementById("consentPrivacyCheckbox");
      if (cb.checked) {
        cb.classList.remove("is-invalid");
        cb.setAttribute("aria-invalid", "false");
        document.getElementById("privacyErrorHint").classList.add("hidden");
      }
    } else if (type === "offer") {
      const cb = document.getElementById("consentOfferCheckbox");
      if (cb.checked) {
        cb.classList.remove("is-invalid");
        cb.setAttribute("aria-invalid", "false");
        document.getElementById("offerErrorHint").classList.add("hidden");
      }
    }
    syncTerminalTelemetry();
  }

  // Проверка согласий исключительно при нажатии на кнопку отправки
  function validateConsentsOnSubmit() {
    const privacyCb = document.getElementById("consentPrivacyCheckbox");
    const offerCb = document.getElementById("consentOfferCheckbox");

    const privacyInvalid = !privacyCb.checked;
    const offerInvalid = !offerCb.checked;

    privacyCb.classList.toggle("is-invalid", privacyInvalid);
    privacyCb.setAttribute("aria-invalid", String(privacyInvalid));
    document.getElementById("privacyErrorHint").classList.toggle("hidden", !privacyInvalid);

    offerCb.classList.toggle("is-invalid", offerInvalid);
    offerCb.setAttribute("aria-invalid", String(offerInvalid));
    document.getElementById("offerErrorHint").classList.toggle("hidden", !offerInvalid);

    return privacyCb.checked && offerCb.checked;
  }

  // 3. Живая индикация готовности заявки в шапке
  function syncTerminalTelemetry() {
    const dot = document.getElementById("terminalStatusDot");
    const label = document.getElementById("terminalTelemetry");

    const nameOk = isNameValid();
    const contactOk = detectContactChannel(document.getElementById("contactValue").value) !== null;
    const taskOk = isTaskValid();
    const privacyOk = document.getElementById("consentPrivacyCheckbox").checked;
    const offerOk = document.getElementById("consentOfferCheckbox").checked;

    const readyCount = [nameOk, contactOk, taskOk, privacyOk, offerOk].filter(Boolean).length;
    const urlOk = !document.getElementById("extraSite").classList.contains("is-invalid");

    if (readyCount === 5 && !urlOk) {
      dot.className = "w-2 h-2 rounded-full bg-[#EF4444] transition-colors";
      label.textContent = gsT("Проверьте ссылку на сайт");
      label.className = "font-mono-code text-[11px] text-[#EF4444]";
    } else if (readyCount === 5) {
      dot.className = "w-2 h-2 rounded-full bg-emerald-400 transition-colors";
      label.textContent = gsT("READY // Заявка готова к отправке");
      label.className = "font-mono-code text-[11px] text-emerald-400";
    } else if (readyCount > 0) {
      dot.className = "w-2 h-2 rounded-full bg-[#EF4444] transition-colors";
      label.textContent = `${gsT("PROGRESS // Заполнено ")}${readyCount}${gsT(" из 5 обязательных")}`;
      label.className = "font-mono-code text-[11px] text-[#94A3B8]";
    } else {
      dot.className = "w-2 h-2 rounded-full bg-[#64748B] transition-colors";
      label.textContent = gsT("STATUS // Заполните обязательные поля");
      label.className = "font-mono-code text-[11px] text-[#64748B]";
    }
  }

  // 4. Раскрытие дополнительных параметров
  function toggleExtraSection(force) {
    const btn = document.getElementById("extraToggleBtn");
    const body = document.getElementById("extraSectionBody");
    const icon = document.getElementById("extraToggleIcon");
    const nextOpen = typeof force === "boolean" ? force : !body.classList.contains("is-open");

    body.classList.toggle("is-open", nextOpen);
    body.inert = !nextOpen;
    body.setAttribute("aria-hidden", String(!nextOpen));
    btn.setAttribute("aria-expanded", String(nextOpen));
    icon.style.transform = nextOpen ? "rotate(45deg)" : "rotate(0deg)";
  }

  function validateUrlField() {
    const input = document.getElementById("extraSite");
    const hint = document.getElementById("extraUrlHint");
    const val = input.value.trim();

    if (!val) {
      input.classList.remove("is-valid", "is-invalid");
      input.setAttribute("aria-invalid", "false");
      hint.classList.add("hidden");
      return true;
    }

    let ok = false;
    try {
      const parsed = new URL(val);
      ok =
        /^https?:\/\//i.test(val) &&
        !/\s/.test(val) &&
        (parsed.protocol === "http:" || parsed.protocol === "https:") &&
        parsed.hostname.includes(".") &&
        !parsed.username &&
        !parsed.password;
    } catch (_) {
      ok = false;
    }

    input.classList.toggle("is-valid", ok);
    input.classList.toggle("is-invalid", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    hint.classList.toggle("hidden", ok);
    return ok;
  }

  const quickForm = document.getElementById("quickContactForm");
  function invalidatePreview() {
    document.getElementById("prototypeResultBox").classList.add("hidden");
    document.getElementById("prototypeSummaryList").replaceChildren();
  }
  quickForm.addEventListener("input", () => {
    invalidatePreview();
    document.getElementById("mailStatus").textContent = "";
  });
  quickForm.addEventListener("change", invalidatePreview);
  // 5. Клиентская проверка вложений (серверная проверка потребуется отдельно)
  const dropZone = document.getElementById("fileDropZone");
  if (dropZone) {
    ["dragenter", "dragover"].forEach((evt) => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropZone.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dropZone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropZone.classList.remove("is-dragover");
      });
    });
    dropZone.addEventListener("drop", (e) => {
      if (e.dataTransfer && e.dataTransfer.files) {
        addFiles(e.dataTransfer.files);
      }
    });
  }

  function handleFilesInput(inputEl) {
    if (inputEl.files) {
      addFiles(inputEl.files);
    }
    inputEl.value = "";
  }

  function addFiles(fileList) {
    const errorHint = document.getElementById("fileErrorHint");
    const errors = [];
    let total = selectedFiles.reduce((sum, file) => sum + file.size, 0);
    for (const file of Array.from(fileList)) {
      const ext = file.name.split(".").pop().toLowerCase();
      const mime = file.type.toLowerCase();
      if (
        selectedFiles.some(
          (f) => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified,
        )
      )
        continue;
      if (
        !file.name.includes(".") ||
        !Object.hasOwn(FILE_TYPES, ext) ||
        (mime && mime !== "application/octet-stream" && !FILE_TYPES[ext].includes(mime))
      ) {
        errors.push(`«${file.name}${gsT("»: допустимы PDF, DOCX, FIG, ZIP, PNG")}`);
        continue;
      }
      if (!file.size) {
        errors.push(`«${file.name}${gsT("»: пустой файл")}`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        errors.push(`«${file.name}${gsT("»: превышает 25 МиБ")}`);
        continue;
      }
      if (selectedFiles.length >= MAX_FILES) {
        errors.push(`${gsT("Не более ")}${MAX_FILES}${gsT(" файлов")}`);
        continue;
      }
      if (total + file.size > MAX_TOTAL_FILE_BYTES) {
        errors.push(gsT("Превышен общий лимит 125 МиБ"));
        continue;
      }
      selectedFiles.push(file);
      total += file.size;
    }
    errorHint.textContent = [...new Set(errors)].join(" · ");
    errorHint.classList.toggle("hidden", errors.length === 0);
    renderFilesList();
    updateExtraCounter();
    invalidatePreview();
  }

  function removeFileAt(index) {
    if (!Number.isInteger(index) || index < 0 || index >= selectedFiles.length) return;
    selectedFiles.splice(index, 1);
    invalidatePreview();
    document.getElementById("fileErrorHint").classList.add("hidden");
    renderFilesList();
    updateExtraCounter();
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes}${gsT(" Б")}`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}${gsT(" КиБ")}`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}${gsT(" МиБ")}`;
  }

  function renderFilesList() {
    const listEl = document.getElementById("attachedFilesList");
    listEl.replaceChildren();

    if (!selectedFiles.length) {
      listEl.classList.add("hidden");
      return;
    }

    listEl.classList.remove("hidden");

    selectedFiles.forEach((file, idx) => {
      const li = document.createElement("li");
      li.className =
        "flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-[#070709] border border-[var(--border-subtle)] text-xs";

      const left = document.createElement("div");
      left.className = "flex items-center gap-2 min-w-0";

      const badge = document.createElement("span");
      badge.className = "font-mono-code text-[10px] text-[#EF4444] shrink-0";
      badge.textContent = "FILE";

      const nameSpan = document.createElement("span");
      nameSpan.className = "text-[#F8FAFC] truncate";
      nameSpan.textContent = file.name;

      const sizeSpan = document.createElement("span");
      sizeSpan.className = "font-mono-code text-[10px] text-[#64748B] shrink-0";
      sizeSpan.textContent = `(${formatBytes(file.size)})`;

      left.append(badge, nameSpan, sizeSpan);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className =
        "font-mono-code text-xs text-[#64748B] hover:text-[#EF4444] px-1.5 cursor-pointer shrink-0";
      removeBtn.setAttribute("aria-label", `${gsT("Удалить файл ")}${file.name}`);
      removeBtn.textContent = "✕";
      removeBtn.addEventListener("click", () => removeFileAt(idx));

      li.append(left, removeBtn);
      listEl.appendChild(li);
    });
  }

  function updateExtraCounter() {
    const badge = document.getElementById("extraStatusBadge");
    let count = 0;
    if (document.getElementById("extraCompany").value.trim()) count++;
    if (document.getElementById("extraBudget").value.trim()) count++;
    if (document.getElementById("extraTimeline").value.trim()) count++;
    if (document.getElementById("extraSite").value.trim()) count++;
    if (selectedFiles.length > 0) count++;

    if (count === 0) {
      badge.textContent = gsT("Опционально");
      badge.className = "font-mono-code text-[10px] text-[#64748B]";
    } else {
      badge.textContent = `${gsT("Заполнено: ")}${count}`;
      badge.className = "font-mono-code text-[10px] text-[#EF4444]";
    }
  }

  // 6. Отправка формы
  async function handleQuickSubmit(event) {
    event.preventDefault();

    const okName = validateNameField();
    const okContact = validateContactField();
    const okTask = validateTaskField();
    const okUrl = validateUrlField();
    const okConsents = validateConsentsOnSubmit();

    invalidatePreview();
    syncTerminalTelemetry();
    if (!okName || !okContact || !okTask || !okUrl || !okConsents) {
      if (!okUrl) toggleExtraSection(true);
      const firstBad = document.querySelector("#quickContactForm .is-invalid");
      if (firstBad) {
        firstBad.focus({ preventScroll: true });
        firstBad.scrollIntoView({ block: "center", behavior: "instant" });
      }
      return;
    }

    if (mail) return sendRequest(quickForm, selectedFiles, resetQuickForm, gsLocale);
    const direction = document.getElementById("directionInput").value;
    const name = document.getElementById("contactName").value.trim();
    const channel = document.getElementById("detectedChannelInput").value;
    const contact = document.getElementById("contactValue").value.trim();
    const task = document.getElementById("contactTask").value.trim();
    const company = document.getElementById("extraCompany").value.trim();
    const budget = document.getElementById("extraBudget").value.trim();
    const timeline = document.getElementById("extraTimeline").value.trim();
    const site = document.getElementById("extraSite").value.trim();

    const rows = [
      direction ? `${gsT("Направление: ")}${direction}` : null,
      `${gsT("Имя: ")}${name}`,
      `${gsT("Связь (")}${channel}): ${contact}`,
      `${gsT("Задача: ")}${task}`,
      company ? `${gsT("Компания: ")}${company}` : null,
      budget ? `${gsT("Бюджет: ")}${budget}` : null,
      timeline ? `${gsT("Сроки: ")}${timeline}` : null,
      site ? `${gsT("Сайт: ")}${site}` : null,
      selectedFiles.length
        ? `${gsT("Файлы: ")}${selectedFiles.map((f) => `${f.name} (${formatBytes(f.size)})`).join(", ")}`
        : null,
      gsT("Согласие на обработку данных: подтверждено"),
      gsT("Условия оферты: приняты"),
    ].filter(Boolean);

    const summaryContainer = document.getElementById("prototypeSummaryList");
    summaryContainer.replaceChildren();
    rows.forEach((line) => {
      const div = document.createElement("div");
      div.textContent = `• ${line}`;
      summaryContainer.appendChild(div);
    });

    document.getElementById("prototypeResultBox").classList.remove("hidden");
  }

  // 7. Полный сброс формы
  function resetQuickForm() {
    quickForm.reset();
    toggleExtraSection(false);
    invalidatePreview();

    document.getElementById("directionInput").value = "";
    document.getElementById("detectedChannelInput").value = "";
    document
      .querySelectorAll("#contacts .dir-card")
      .forEach((el) => el.setAttribute("aria-pressed", "false"));

    const badge = document.getElementById("detectedChannelBadge");
    badge.textContent = gsT("Авто: Telegram / Email / Тел.");
    badge.classList.remove("is-detected");

    selectedFiles = [];
    renderFilesList();
    updateExtraCounter();
    syncTerminalTelemetry();

    document.querySelectorAll("#contacts .field-input, #contacts .custom-check").forEach((el) => {
      el.classList.remove("is-valid", "is-invalid");
      if (el.hasAttribute("aria-invalid")) el.setAttribute("aria-invalid", "false");
    });
    [
      "nameErrorHint",
      "contactErrorHint",
      "taskErrorHint",
      "extraUrlHint",
      "fileErrorHint",
      "privacyErrorHint",
      "offerErrorHint",
      "prototypeResultBox",
    ].forEach((id) => {
      document.getElementById(id).classList.add("hidden");
    });
    document.getElementById("contactName").focus({ preventScroll: true });
  }

  // 8. Копирование прямых контактов
  const copyStates = new WeakMap();
  async function copyTextValue(btn, text) {
    let state = copyStates.get(btn);
    if (!state) {
      state = { original: btn.textContent, seq: 0, timer: null };
      copyStates.set(btn, state);
    }
    clearTimeout(state.timer);
    const seq = ++state.seq;
    let ok = false;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (_) {
      // Fallback for non-secure or restricted preview contexts; never claim success if denied.
      const active = document.activeElement;
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.cssText = "position:fixed;left:0;top:0;opacity:0;pointer-events:none";
      document.body.append(area);
      try {
        area.select();
        ok = document.execCommand("copy") === true;
      } catch (_) {
      } finally {
        area.remove();
        if (active instanceof HTMLElement) active.focus({ preventScroll: true });
      }
    }
    if (seq !== state.seq) return;
    btn.textContent = ok ? gsT("✓ Скопировано") : gsT("Не скопировано");
    btn.classList.toggle("text-[#EF4444]", ok);
    btn.classList.toggle("border-[#EF4444]/40", ok);
    document.getElementById("gsCopyStatus").textContent = ok
      ? gsT("Контакт скопирован")
      : gsT("Копирование недоступно. Выделите контакт вручную.");
    state.timer = setTimeout(() => {
      btn.textContent = state.original;
      btn.classList.remove("text-[#EF4444]", "border-[#EF4444]/40");
    }, 1500);
  }

  return {
    copyTextValue,
    handleFilesInput,
    handleQuickSubmit,
    onConsentChange,
    resetQuickForm,
    syncTerminalTelemetry,
    toggleDirection,
    toggleExtraSection,
    updateExtraCounter,
    validateContactField,
    validateNameField,
    validateTaskField,
    validateUrlField,
  };
}
