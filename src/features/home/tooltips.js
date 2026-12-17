export function initTooltips({}) {
  // One shared tooltip: used by the remaining contextual hints.
  const tip = document.createElement("div");
  tip.id = "gsContextTooltip";
  tip.setAttribute("role", "tooltip");
  tip.setAttribute("aria-hidden", "true");
  document.body.append(tip);
  let hovered = null,
    focused = null,
    active = null;
  const find = (node) => (node instanceof Element ? node.closest("[data-gs-tip]") : null);
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  function position() {
    if (!active || !active.isConnected) return;
    const r = active.getBoundingClientRect(),
      w = tip.offsetWidth,
      h = tip.offsetHeight;
    const vw = document.documentElement.clientWidth,
      vh = window.innerHeight;
    let x = r.left + (r.width - w) / 2,
      y = r.top - h - 8;
    if (active.dataset.gsTipSide === "left" && r.left >= w + 20) {
      x = r.left - w - 8;
      y = r.top + (r.height - h) / 2;
    } else if (y < 12) y = r.bottom + 8;
    tip.style.left = `${clamp(x, 12, vw - w - 12)}px`;
    tip.style.top = `${clamp(y, 12, vh - h - 12)}px`;
  }
  function describe(el, add) {
    if (!el) return;
    const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== tip.id);
    if (add) ids.push(tip.id);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  }
  function hide() {
    describe(active, false);
    active = null;
    tip.classList.remove("is-visible");
    tip.setAttribute("aria-hidden", "true");
  }
  function show(el) {
    if (!el || !el.isConnected || el.closest("[inert]") || !el.getClientRects().length) {
      hide();
      return;
    }
    if (active !== el) {
      describe(active, false);
      active = el;
      tip.textContent = el.dataset.gsTip;
      describe(el, true);
    }
    position();
    tip.setAttribute("aria-hidden", "false");
    tip.classList.add("is-visible");
  }
  function refresh() {
    show(hovered || focused);
  }
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch") return;
    const next = find(e.target);
    if (next !== hovered) {
      hovered = next;
      refresh();
    }
  });
  document.addEventListener("pointerout", (e) => {
    if (e.pointerType === "touch") return;
    const next = find(e.relatedTarget);
    if (next !== hovered) {
      hovered = next;
      refresh();
    }
  });
  document.addEventListener("focusin", (e) => {
    const el = find(e.target);
    focused = el && e.target.matches(":focus-visible") ? el : null;
    refresh();
  });
  document.addEventListener("focusout", () => {
    focused = null;
    refresh();
  });
  const dismiss = () => {
    hovered = null;
    focused = null;
    hide();
  };
  document.addEventListener("gs-dialog-change", dismiss);
  document.addEventListener("pointerdown", dismiss, true);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") dismiss();
  });
  document.addEventListener("scroll", dismiss, { passive: true, capture: true });
  window.addEventListener("resize", dismiss, { passive: true });
  window.addEventListener("blur", dismiss);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) dismiss();
  });
}
