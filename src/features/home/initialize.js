import { initNavigation } from "./navigation";
import { initApproach } from "./approach";
import { initProcess } from "./process";
import { initAbout } from "./about";
import { initFaq } from "./faq";
import { initContact } from "./contact";
import { initTooltips } from "./tooltips";
import { initServices } from "./services";
import { initProjects } from "./projects";

import en from "./translations.json";

function bind(type, key, handler) {
  document.querySelectorAll("[data-" + type + '="' + key + '"]').forEach((el) => {
    el.addEventListener(type, (event) => handler(el, event));
  });
}

export function initialize(gsLocale, bio, mail) {
  function gsT(text) {
    if (gsLocale !== "en" || typeof text !== "string") return text;
    const key = text.trim();
    return Object.hasOwn(en, key) ? text.replace(key, () => en[key]) : text;
  }
  const {
    gsNavigationMotion,
    gsScrollPage,
    gsRegisterSearchEntries,
    gsNavigateSection,
    highlightArch,
    openModal,
    closeAllModals,
    openCmdPalette,
    closeCmdPalette,
    toggleMobileNav,
    closeMobileNav,
  } = initNavigation({ gsT, gsLocale });
  initApproach({ gsT });
  initProcess({ gsT, gsScrollPage });
  const { breakCircuitAt, restoreCircuit, toggleCircuitTouch } = initAbout({ gsT });
  const { setFaqCategory, searchFaq, selectFaqItem, navigateFaq } = initFaq({
    gsT,
    bio,
    gsNavigationMotion,
    gsRegisterSearchEntries,
  });
  const {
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
  } = initContact({ gsT, gsLocale, mail });
  initTooltips({});
  const { selectServiceDirection } = initServices({ gsT, gsNavigationMotion, gsRegisterSearchEntries });
  const { gsSelectProjectCategory, gsStepAllProjects, gsHandleDemoImageError } = initProjects({
    gsT,
    gsRegisterSearchEntries,
  });
  bind("click", "openCmdPalette", (element, event) => {
    openCmdPalette();
  });
  bind("click", "openModal", (element, event) => {
    openModal("cabinetModal");
  });
  bind("click", "toggleMobileNav", (element, event) => {
    toggleMobileNav();
  });
  bind("click", "closeMobileNav", (element, event) => {
    closeMobileNav();
  });
  bind("click", "highlightArch", (element, event) => {
    highlightArch("client");
  });
  bind("click", "highlightArch2", (element, event) => {
    highlightArch("admin");
  });
  bind("click", "highlightArch3", (element, event) => {
    highlightArch("backend");
  });
  bind("click", "selectServiceDirection", (element, event) => {
    selectServiceDirection("web");
  });
  bind("click", "selectServiceDirection2", (element, event) => {
    selectServiceDirection("design");
  });
  bind("click", "selectServiceDirection3", (element, event) => {
    selectServiceDirection("systems");
  });
  bind("click", "gsSelectProjectCategory", (element, event) => {
    gsSelectProjectCategory("sites");
  });
  bind("click", "gsSelectProjectCategory2", (element, event) => {
    gsSelectProjectCategory("ecommerce");
  });
  bind("click", "gsSelectProjectCategory3", (element, event) => {
    gsSelectProjectCategory("redesign");
  });
  bind("click", "gsSelectProjectCategory4", (element, event) => {
    gsSelectProjectCategory("systems");
  });
  bind("click", "gsStepAllProjects", (element, event) => {
    gsStepAllProjects(-1);
  });
  bind("click", "gsStepAllProjects2", (element, event) => {
    gsStepAllProjects(1);
  });
  bind("mouseleave", "restoreCircuit", (element, event) => {
    restoreCircuit();
  });
  bind("mouseenter", "breakCircuitAt", (element, event) => {
    breakCircuitAt(0);
  });
  bind("click", "toggleCircuitTouch", (element, event) => {
    toggleCircuitTouch(0);
  });
  bind("mouseenter", "breakCircuitAt2", (element, event) => {
    breakCircuitAt(1);
  });
  bind("click", "toggleCircuitTouch2", (element, event) => {
    toggleCircuitTouch(1);
  });
  bind("mouseenter", "breakCircuitAt3", (element, event) => {
    breakCircuitAt(2);
  });
  bind("click", "toggleCircuitTouch3", (element, event) => {
    toggleCircuitTouch(2);
  });
  bind("mouseenter", "breakCircuitAt4", (element, event) => {
    breakCircuitAt(3);
  });
  bind("click", "toggleCircuitTouch4", (element, event) => {
    toggleCircuitTouch(3);
  });
  bind("mouseenter", "breakCircuitAt5", (element, event) => {
    breakCircuitAt(4);
  });
  bind("click", "toggleCircuitTouch5", (element, event) => {
    toggleCircuitTouch(4);
  });
  bind("click", "setFaqCategory", (element, event) => {
    setFaqCategory("cost");
  });
  bind("click", "setFaqCategory2", (element, event) => {
    setFaqCategory("dev");
  });
  bind("click", "setFaqCategory3", (element, event) => {
    setFaqCategory("collab");
  });
  bind("click", "setFaqCategory4", (element, event) => {
    setFaqCategory("handover");
  });
  bind("click", "setFaqCategory5", (element, event) => {
    setFaqCategory("support");
  });
  bind("click", "setFaqCategory6", (element, event) => {
    setFaqCategory("all");
  });
  bind("input", "searchFaq", (element, event) => {
    searchFaq(element.value);
  });
  bind("click", "navigateFaq", (element, event) => {
    navigateFaq(-1);
  });
  bind("click", "navigateFaq2", (element, event) => {
    navigateFaq(1);
  });
  bind("click", "copyTextValue", (element, event) => {
    copyTextValue(element, "@growth_spot_ru");
  });
  bind("click", "copyTextValue2", (element, event) => {
    copyTextValue(element, "hello@growth-spot.ru");
  });
  bind("submit", "handleQuickSubmit", (element, event) => {
    handleQuickSubmit(event);
  });
  bind("click", "toggleDirection", (element, event) => {
    toggleDirection(element, "Разработка сайта");
  });
  bind("click", "toggleDirection2", (element, event) => {
    toggleDirection(element, "Дизайн и редизайн");
  });
  bind("click", "toggleDirection3", (element, event) => {
    toggleDirection(element, "Веб-система и интеграции");
  });
  bind("click", "toggleDirection4", (element, event) => {
    toggleDirection(element, "Доработка или консультация");
  });
  bind("input", "validateNameField", (element, event) => {
    validateNameField();
    syncTerminalTelemetry();
  });
  bind("input", "validateContactField", (element, event) => {
    validateContactField();
    syncTerminalTelemetry();
  });
  bind("input", "validateTaskField", (element, event) => {
    validateTaskField();
    syncTerminalTelemetry();
  });
  bind("click", "toggleExtraSection", (element, event) => {
    toggleExtraSection();
  });
  bind("input", "updateExtraCounter", (element, event) => {
    updateExtraCounter();
  });
  bind("input", "validateUrlField", (element, event) => {
    validateUrlField();
    updateExtraCounter();
    syncTerminalTelemetry();
  });
  bind("click", "openFiles", (element, event) => {
    if (event.target.id !== "extraFilesInput") document.getElementById("extraFilesInput").click();
  });
  bind("keydown", "openFiles2", (element, event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      document.getElementById("extraFilesInput").click();
    }
  });
  bind("change", "handleFilesInput", (element, event) => {
    handleFilesInput(element);
  });
  bind("change", "onConsentChange", (element, event) => {
    onConsentChange("privacy");
  });
  bind("click", "stopPropagation", (element, event) => {
    event.stopPropagation();
  });
  bind("change", "onConsentChange2", (element, event) => {
    onConsentChange("offer");
  });
  bind("click", "resetQuickForm", (element, event) => {
    resetQuickForm();
  });
  bind("click", "gsNavigateSection", (element, event) => {
    gsNavigateSection("top");
  });
  bind("click", "closeCmdPalette", (element, event) => {
    closeCmdPalette();
  });
  bind("click", "closeAllModals", (element, event) => {
    closeAllModals();
  });
}
