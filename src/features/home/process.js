export function initProcess({ gsT, gsScrollPage }) {
  const track = document.getElementById("process");
  const stage = track.querySelector(".process-sticky-stage");
  const inner = track.querySelector(".process-inner");
  const header = document.querySelector("body > header");
  const cards = Array.from(track.querySelectorAll(".step-card"));
  const labels = cards.map((card) => card.querySelector(".step-num"));
  const buttons = cards.map((card) => card.querySelector(".process-step-action"));
  const bar = document.getElementById("processMainBar");
  const percent = document.getElementById("processPercentText");
  const activeLabel = document.getElementById("processActiveLabel");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(min-width: 1024px)");
  let pinned = false,
    headerHeight = 73,
    distance = 0;
  let active = -1,
    lastPercent = -1,
    frame = 0,
    layoutDirty = true;
  const clamp = (n) => Math.max(0, Math.min(1, n));

  function renderStep(index) {
    if (active === index) return;
    active = index;
    activeLabel.textContent = `${gsT("Этап ")}${String(index + 1).padStart(2, "0")}${gsT(" из ")}${String(cards.length).padStart(2, "0")}`;
    cards.forEach((card, i) => {
      card.classList.toggle("is-current", i === index);
      card.classList.toggle("is-passed", i < index);
      card.classList.toggle("is-upcoming", i > index);
      labels[i].classList.toggle("text-[#EF4444]", i === index);
      labels[i].classList.toggle("text-[#94A3B8]", i !== index);
      if (i === index) buttons[i].setAttribute("aria-current", "step");
      else buttons[i].removeAttribute("aria-current");
    });
  }
  function measure() {
    // Measure only on layout changes. Header height excludes the expanded mobile menu.
    headerHeight = header
      ? header.firstElementChild.getBoundingClientRect().height + 1
      : innerWidth < 640
        ? 65
        : 73;
    track.style.setProperty("--process-header", `${headerHeight}px`);
    const stageStyle = getComputedStyle(stage);
    const padding = parseFloat(stageStyle.paddingTop) + parseFloat(stageStyle.paddingBottom);
    // Reserve extra space for the desktop status and helper line before enabling pinning.
    const canPin =
      desktop.matches &&
      !motion.matches &&
      inner.getBoundingClientRect().height + padding + (pinned ? 0 : 36) <= window.innerHeight - headerHeight;
    if (canPin !== pinned || active === -1) {
      pinned = canPin;
      track.classList.toggle("is-pinned", pinned);
      buttons.forEach((button) => {
        button.hidden = !pinned;
      });
      active = -1;
      lastPercent = -1;
      if (!pinned) {
        cards.forEach((card, i) => {
          card.classList.remove("is-current", "is-passed", "is-upcoming");
          labels[i].classList.remove("text-[#EF4444]");
          labels[i].classList.add("text-[#94A3B8]");
          buttons[i].removeAttribute("aria-current");
        });
        bar.style.width = "100%";
        percent.textContent = `${String(cards.length).padStart(2, "0")}${gsT(" этапов")}`;
      }
    }
    distance = pinned ? Math.max(0, track.clientHeight - stage.offsetHeight) : 0;
  }
  function update() {
    frame = 0;
    if (layoutDirty) {
      layoutDirty = false;
      measure();
    }
    if (!pinned || !distance) return;
    const ratio = clamp((headerHeight - track.getBoundingClientRect().top - track.clientTop) / distance);
    const pct = Math.round(ratio * 100);
    if (pct !== lastPercent) {
      lastPercent = pct;
      bar.style.width = `${pct}%`;
      percent.textContent = `${pct}%`;
    }
    renderStep(Math.round(ratio * (cards.length - 1)));
  }
  function schedule(layout = false) {
    if (layout) layoutDirty = true;
    if (!frame) frame = requestAnimationFrame(update);
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      if (!pinned || !distance) return;
      const target =
        window.scrollY +
        track.getBoundingClientRect().top +
        track.clientTop -
        headerHeight +
        (distance * i) / (cards.length - 1);
      gsScrollPage(target);
    }),
  );
  window.addEventListener("scroll", () => schedule(), { passive: true });
  window.addEventListener("resize", () => schedule(true), { passive: true });
  motion.addEventListener("change", () => schedule(true));
  desktop.addEventListener("change", () => schedule(true));
  if (document.fonts) document.fonts.ready.then(() => schedule(true));
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(() => schedule(true));
    observer.observe(inner);
    if (header) observer.observe(header.firstElementChild);
  }
  update();
}
