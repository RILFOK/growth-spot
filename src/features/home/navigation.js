export function initNavigation({ gsT, gsLocale }) {
  function gsSetLanguage(next, trigger) {
    if (!["ru", "en"].includes(next) || next === gsLocale) return;
    const form = document.getElementById("quickContactForm");
    const dirty =
      form &&
      (Array.from(form.elements).some((field) => {
        if (field.type === "checkbox" || field.type === "radio") return field.checked;
        if (field.type === "file") return field.files.length > 0;
        if (field.matches("input:not([type=hidden]), textarea, select")) return Boolean(field.value.trim());
        return field.id === "directionInput" && Boolean(field.value);
      }) ||
        document.getElementById("attachedFilesList")?.children.length > 0);
    if (
      dirty &&
      !window.confirm(
        gsT(
          "При смене языка страница перезагрузится. Несохранённые данные заявки и вложения будут потеряны. Продолжить?",
        ),
      )
    )
      return;
    const url = new URL(location.href);
    url.pathname = "/" + next + "/";
    url.searchParams.delete("lang");
    const active = trigger.closest("footer")
      ? "information"
      : document.querySelector('[data-spy][aria-current="location"]')?.dataset.spy;
    if (active) url.hash = active;

    location.assign(url.href);
  }
  document
    .querySelectorAll("[data-gs-lang]")
    .forEach((button) =>
      button.addEventListener("click", () => gsSetLanguage(button.dataset.gsLang, button)),
    );
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Stop repeating decorative animations outside the viewport or a visible tab.
  const decorativeAnimations = Array.from(
    document.querySelectorAll(
      ".btn-primary, .marquee-wrapper, #top, #services, #about, #contacts, .animate-ping",
    ),
  );
  const visibleDecorations = new Set();
  function syncDecorativeAnimation(el) {
    el.classList.toggle("gs-perf-paused", document.hidden || !visibleDecorations.has(el));
  }
  if ("IntersectionObserver" in window) {
    const decorativeObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visibleDecorations.add(target);
        else visibleDecorations.delete(target);
        syncDecorativeAnimation(target);
      });
    });
    decorativeAnimations.forEach((el) => {
      syncDecorativeAnimation(el);
      decorativeObserver.observe(el);
    });
    document.addEventListener("visibilitychange", () =>
      decorativeAnimations.forEach(syncDecorativeAnimation),
    );
  }

  // Бесшовная лента: два одинаковых цикла, каждый не уже видимой области.
  const marqueeWrapper = document.querySelector(".marquee-wrapper");
  const marqueeTrack = marqueeWrapper.querySelector(".marquee-track");
  const [marqueeFirst, marqueeSecond] = marqueeTrack.querySelectorAll(".marquee-cycle");
  const marqueeOriginal = marqueeFirst.querySelector(".marquee-set");
  let marqueeLayoutKey = "";
  const marqueeMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function layoutMarquee() {
    if (marqueeMotion.matches) {
      marqueeTrack.classList.remove("is-ready");
      marqueeFirst.replaceChildren(marqueeOriginal);
      marqueeSecond.replaceChildren();
      marqueeLayoutKey = "";
      return;
    }
    const unitWidth = marqueeOriginal.getBoundingClientRect().width;
    if (!unitWidth) return;
    const copies = Math.max(1, Math.ceil(marqueeWrapper.clientWidth / unitWidth));
    const layoutKey = `${unitWidth}:${copies}`;
    if (layoutKey === marqueeLayoutKey) return;
    marqueeLayoutKey = layoutKey;
    marqueeFirst.replaceChildren(marqueeOriginal);
    for (let i = 1; i < copies; i++) {
      const clone = marqueeOriginal.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      marqueeFirst.appendChild(clone);
    }
    marqueeSecond.replaceChildren(
      ...Array.from(marqueeFirst.children, (node) => {
        const clone = node.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        return clone;
      }),
    );
    marqueeTrack.style.setProperty(
      "--marquee-duration",
      `${marqueeFirst.getBoundingClientRect().width / 32}s`,
    );
    marqueeTrack.classList.add("is-ready");
  }
  layoutMarquee();
  window.addEventListener("resize", layoutMarquee);
  marqueeMotion.addEventListener("change", layoutMarquee);
  if (document.fonts) document.fonts.ready.then(layoutMarquee);

  // 1. 3D PARTICLE GLOBE НА CANVAS + ПРОЖЕКТОР СЕТКИ В HERO
  const heroSection = document.getElementById("top");
  const heroGridSpot = document.getElementById("heroGridSpot");
  const canvas = document.getElementById("globe3dCanvas");
  const ctx = canvas.getContext("2d");
  const heroArchitecture = document.getElementById("heroArchitecture");
  const heroGlobeGlow = document.getElementById("heroGlobeGlow");
  let globeCenterX = 0,
    globeCenterY = 0;
  let globeTargetX = 0,
    globeTargetY = 0;
  let globeInitialized = false,
    globeLastFrame = null;
  let cw = 0,
    ch = 0,
    dpr = 0,
    isHeroVisible = false,
    rafId = null;
  let globeDirty = true;
  let pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function updateGlobeGlow() {
    heroGlobeGlow.style.left = `${globeCenterX}px`;
    heroGlobeGlow.style.top = `${globeCenterY}px`;
  }

  function alignGlobeToArchitecture() {
    const bounds = canvas.getBoundingClientRect();
    const panel = heroArchitecture.getBoundingClientRect();
    if (!bounds.width || !bounds.height || !panel.width || !panel.height) return;
    const x = panel.left + panel.width / 2 - bounds.left;
    const y = panel.top + panel.height / 2 - bounds.top;
    const changed = !globeInitialized || x !== globeTargetX || y !== globeTargetY;
    globeTargetX = x;
    globeTargetY = y;
    // Initial placement and offscreen layout changes need no animation.
    if (!globeInitialized || !isHeroVisible || prefersReducedMotion) {
      globeCenterX = x;
      globeCenterY = y;
      globeInitialized = true;
      updateGlobeGlow();
    }
    if (changed) globeDirty = true;
    scheduleGlobe();
  }

  function resizeGlobe() {
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    // Reassigning canvas.width/height clears the bitmap even at the same size.
    if (width !== cw || height !== ch || nextDpr !== dpr) {
      cw = width;
      ch = height;
      dpr = nextDpr;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      globeDirty = true;
    }
    alignGlobeToArchitecture();
  }
  window.addEventListener("resize", resizeGlobe, { passive: true });
  resizeGlobe();
  if (document.fonts) {
    document.fonts.ready.then(resizeGlobe);
    document.fonts.addEventListener("loadingdone", resizeGlobe);
  }
  if ("ResizeObserver" in window) {
    const globeLayoutObserver = new ResizeObserver(resizeGlobe);
    globeLayoutObserver.observe(heroSection, { box: "border-box" });
    globeLayoutObserver.observe(heroArchitecture, { box: "border-box" });
    if (heroArchitecture.offsetParent && heroArchitecture.offsetParent !== heroSection) {
      globeLayoutObserver.observe(heroArchitecture.offsetParent, { box: "border-box" });
    }
    globeLayoutObserver.observe(marqueeWrapper, { box: "border-box" });
  }

  const NUM_POINTS = 240;
  const spherePoints = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < NUM_POINTS; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / NUM_POINTS);
    spherePoints.push({
      x: Math.cos(theta) * Math.sin(phi),
      y: Math.sin(theta) * Math.sin(phi),
      z: Math.cos(phi),
      isAccent: i % 9 === 0,
    });
  }

  let rotY = 0,
    rotX = 0.25;

  function scheduleGlobe() {
    if (!isHeroVisible || document.hidden || rafId !== null) return;
    if (prefersReducedMotion && !globeDirty) return;
    rafId = requestAnimationFrame(render3DGlobe);
  }
  function render3DGlobe(timestamp) {
    rafId = null;
    if (!isHeroVisible || document.hidden || !globeInitialized) return;
    globeDirty = false;
    const dt = globeLastFrame === null ? 16.7 : Math.min(50, Math.max(0, timestamp - globeLastFrame));
    globeLastFrame = timestamp;
    // Smooth genuine reflows (font loading, responsive changes), not the entrance.
    if (globeCenterX !== globeTargetX || globeCenterY !== globeTargetY) {
      const blend = prefersReducedMotion ? 1 : 1 - Math.exp(-dt / 85);
      globeCenterX += (globeTargetX - globeCenterX) * blend;
      globeCenterY += (globeTargetY - globeCenterY) * blend;
      if (Math.abs(globeTargetX - globeCenterX) < 0.15) globeCenterX = globeTargetX;
      if (Math.abs(globeTargetY - globeCenterY) < 0.15) globeCenterY = globeTargetY;
      updateGlobeGlow();
    }
    ctx.clearRect(0, 0, cw, ch);

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    if (!prefersReducedMotion) {
      rotY += 0.0028 + pointer.x * 0.01;
      rotX = 0.25 + pointer.y * 0.28;
    }

    const centerX = globeCenterX;
    const centerY = globeCenterY;
    const radius = Math.min(cw, ch) * (cw < 768 ? 0.26 : 0.36);

    const coreGlow = ctx.createRadialGradient(
      centerX,
      centerY,
      radius * 0.05,
      centerX,
      centerY,
      radius * 1.35,
    );
    coreGlow.addColorStop(0, "rgba(239, 68, 68, 0.18)");
    coreGlow.addColorStop(0.55, "rgba(185, 28, 28, 0.05)");
    coreGlow.addColorStop(1, "rgba(7, 7, 9, 0)");
    ctx.fillStyle = coreGlow;
    ctx.fillRect(0, 0, cw, ch);

    const cosY = Math.cos(rotY),
      sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX),
      sinX = Math.sin(rotX);

    const projected = spherePoints.map((p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;
      const fov = 2.6;
      const scale = fov / (fov + z2);
      return {
        px: centerX + x1 * radius * scale,
        py: centerY + y2 * radius * scale,
        z: z2,
        scale,
        isAccent: p.isAccent,
      };
    });

    const maxDist = radius * 0.34;
    const maxDistSq = maxDist * maxDist;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      if (a.z > 0.35) continue;
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        if (b.z > 0.35) continue;
        const dx = a.px - b.px,
          dy = a.py - b.py;
        const distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          const alpha = (1 - Math.sqrt(distSq) / maxDist) * (0.22 * a.scale);
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle =
            a.isAccent || b.isAccent
              ? `rgba(239, 68, 68, ${alpha * 1.35})`
              : `rgba(248, 250, 252, ${alpha * 0.6})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    projected.forEach((p) => {
      const depthAlpha = Math.max(0.12, (1 - (p.z + 1) / 2) * 0.8);
      ctx.beginPath();
      ctx.arc(p.px, p.py, (p.isAccent ? 2.2 : 1.3) * p.scale, 0, Math.PI * 2);
      ctx.fillStyle = p.isAccent
        ? `rgba(239, 68, 68, ${depthAlpha})`
        : `rgba(226, 232, 240, ${depthAlpha * 0.7})`;
      ctx.fill();
    });

    scheduleGlobe();
  }

  const heroObs = new IntersectionObserver(
    (entries) => {
      isHeroVisible = entries[0].isIntersecting;
      if (isHeroVisible) {
        globeDirty = true;
        scheduleGlobe();
      } else {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        globeLastFrame = null;
      }
    },
    { threshold: 0.05 },
  );
  heroObs.observe(heroSection);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      globeLastFrame = null;
    } else scheduleGlobe();
  });

  function frameMouseMove(element, callback) {
    let frame = null,
      latest = null;
    element.addEventListener(
      "mousemove",
      (event) => {
        latest = event;
        if (frame !== null) return;
        frame = requestAnimationFrame(() => {
          frame = null;
          callback(latest);
        });
      },
      { passive: true },
    );
    element.addEventListener(
      "mouseleave",
      () => {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        latest = null;
      },
      { passive: true },
    );
  }
  frameMouseMove(heroSection, (e) => {
    const r = heroSection.getBoundingClientRect();
    if (heroGridSpot) {
      heroGridSpot.style.setProperty("--hx", `${e.clientX - r.left}px`);
      heroGridSpot.style.setProperty("--hy", `${e.clientY - r.top}px`);
    }
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Контакты: тот же прожектор сетки, отдельные координаты секции.
  const contactsSection = document.getElementById("contacts");
  const contactsGridSpot = document.getElementById("contactsGridSpot");
  if (contactsSection && contactsGridSpot) {
    frameMouseMove(contactsSection, (e) => {
      const r = contactsGridSpot.getBoundingClientRect();
      contactsGridSpot.style.setProperty("--hx", `${e.clientX - r.left}px`);
      contactsGridSpot.style.setProperty("--hy", `${e.clientY - r.top}px`);
    });
    contactsSection.addEventListener(
      "mouseleave",
      () => {
        contactsGridSpot.style.removeProperty("--hx");
        contactsGridSpot.style.removeProperty("--hy");
      },
      { passive: true },
    );
  }

  // 2. ДВУХСЛОЙНАЯ МАГНИТНАЯ КНОПКА В HERO (#03)
  const magBtn = document.getElementById("magneticCta");
  if (magBtn && !prefersReducedMotion) {
    const inner = magBtn.querySelector(".mag-inner");
    frameMouseMove(magBtn, (e) => {
      const r = magBtn.getBoundingClientRect();
      const dx = Math.max(-14, Math.min(14, (e.clientX - (r.left + r.width / 2)) * 0.15));
      const dy = Math.max(-5, Math.min(5, (e.clientY - (r.top + r.height / 2)) * 0.15));
      magBtn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      if (inner) inner.style.transform = `translate3d(${dx * 0.35}px, ${dy * 0.35}px, 0)`;
    });
    magBtn.addEventListener("mouseleave", () => {
      magBtn.style.transform = "translate3d(0, 0, 0)";
      if (inner) inner.style.transform = "translate3d(0, 0, 0)";
    });
  }

  // Shared border spotlight for all panels. Latest pointer position, one update per frame.
  document
    .querySelectorAll(".surface-panel, .approach-panel, .srv-surface, #projects .gs-surface")
    .forEach((panel) => {
      frameMouseMove(panel, (e) => {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
        panel.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

  // 7. ЕДИНЫЙ ОБРАБОТЧИК СКРОЛЛА (ВЕРХНЯЯ ШКАЛА, КРУГОВОЕ КОЛЬЦО #33, ПРАВЫЙ HUD-СКРОЛЛБАР #56)
  const topBar = document.getElementById("topScrollBar");
  const ringCircle = document.getElementById("scrollRingCircle");
  const circumference = 2 * Math.PI * 21;
  const hudItems = document.querySelectorAll(".hud-item");
  const spyLinks = document.querySelectorAll(".nav-spy");
  const mobileSpyLinks = document.querySelectorAll('#mobileNav a[href^="#"]');
  const siteHeader = document.querySelector("body > header");
  const spySections = document.querySelectorAll("[data-spy-section]");

  // Резервный механизм только для браузеров без scroll-driven animations.
  const topBarMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const nativeTopBar = typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll(root block)");
  let topBarTarget = 0;
  let topBarDisplayed = null;
  let topBarFrame = null;
  let topBarLastTime = null;

  function paintTopBar(ratio) {
    topBar.style.transform = `scaleX(${ratio})`;
  }

  function animateTopBar(now) {
    topBarFrame = null;
    const dt = topBarLastTime === null ? 1000 / 60 : Math.min(34, Math.max(0, now - topBarLastTime));
    topBarLastTime = now;
    // Независимое от частоты кадров сглаживание, без перелёта через цель.
    topBarDisplayed += (topBarTarget - topBarDisplayed) * (1 - Math.exp(-dt / 100));
    const epsilon = 0.3 / Math.max(1, window.innerWidth);
    if (Math.abs(topBarTarget - topBarDisplayed) <= epsilon || topBarMotion.matches) {
      topBarDisplayed = topBarTarget;
      topBarLastTime = null;
      paintTopBar(topBarDisplayed);
      return;
    }
    paintTopBar(topBarDisplayed);
    topBarFrame = requestAnimationFrame(animateTopBar);
  }

  function setTopBarProgress(ratio) {
    if (!topBar) return;
    if (nativeTopBar && !topBarMotion.matches) {
      if (topBarFrame !== null) cancelAnimationFrame(topBarFrame);
      topBarFrame = null;
      topBarLastTime = null;
      topBarDisplayed = null;
      if (topBar.style.transform) topBar.style.removeProperty("transform");
      return;
    }
    topBarTarget = ratio;
    if (topBarDisplayed === null || topBarMotion.matches) {
      if (topBarFrame !== null) cancelAnimationFrame(topBarFrame);
      topBarFrame = null;
      topBarLastTime = null;
      topBarDisplayed = ratio;
      paintTopBar(ratio);
      return;
    }
    if (topBarFrame === null && topBarDisplayed !== topBarTarget) {
      topBarLastTime = null;
      topBarFrame = requestAnimationFrame(animateTopBar);
    }
  }

  let scrollFrame = null,
    lastHudSection = null,
    lastRingRatio = null;
  function scheduleScroll() {
    if (scrollFrame === null) scrollFrame = requestAnimationFrame(handleScroll);
  }
  function handleScroll() {
    scrollFrame = null;
    const scrollRoot = document.scrollingElement || document.documentElement;
    const maxScroll = Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight);
    const position = Math.max(0, scrollRoot.scrollTop);
    const ratio =
      maxScroll <= 0 || position <= 0 ? 0 : maxScroll - position <= 1 ? 1 : Math.min(1, position / maxScroll);

    // Синхронизация правого HUD-скроллбара (#56)
    // One reading line in the visible area below the sticky header.
    const headerHeight = siteHeader?.getBoundingClientRect().height || 0;
    const readingLine = headerHeight + Math.max(0, innerHeight - headerHeight) * 0.5;
    let currentSecId = "top";
    spySections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= readingLine) currentSecId = sec.dataset.spySection;
    });
    setTopBarProgress(ratio);
    if (ringCircle && ratio !== lastRingRatio) {
      ringCircle.style.strokeDashoffset = circumference * (1 - ratio);
      lastRingRatio = ratio;
    }
    if (currentSecId !== lastHudSection) {
      const syncLink = (link, id) => {
        const active = id === currentSecId;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      };
      hudItems.forEach((item) => syncLink(item, item.dataset.hud));
      spyLinks.forEach((link) => syncLink(link, link.dataset.spy));
      mobileSpyLinks.forEach((link) => {
        const active = link.hash === "#" + currentSecId;
        link.classList.toggle("text-[#F8FAFC]", active);
        link.classList.toggle("text-[#94A3B8]", !active);
        link.classList.toggle("font-medium", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      lastHudSection = currentSecId;
    }
  }
  topBarMotion.addEventListener("change", scheduleScroll);
  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll, { passive: true });
  window.addEventListener("pageshow", scheduleScroll);
  window.addEventListener("load", scheduleScroll, { once: true });
  if (typeof ResizeObserver !== "undefined") {
    const scrollSizeObserver = new ResizeObserver(scheduleScroll);
    scrollSizeObserver.observe(document.body);
    scrollSizeObserver.observe(document.documentElement);
  }
  handleScroll();

  // 8. Unified section navigation. Native smooth scrolling, no custom animation loop.
  const gsSectionIds = new Set([...Array.from(spySections, (sec) => sec.id), "information"]);
  const gsNavigationMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let gsNavigationPending = false,
    gsNavigationTimer = 0,
    gsHistoryFrame = 0;
  function gsFinishNavigation() {
    gsNavigationPending = false;
    clearTimeout(gsNavigationTimer);
  }
  function gsCancelNavigation() {
    if (gsHistoryFrame) {
      cancelAnimationFrame(gsHistoryFrame);
      gsHistoryFrame = 0;
    }
    if (!gsNavigationPending) return;
    gsFinishNavigation();
    window.scrollTo({ top: window.scrollY, behavior: "instant" });
  }
  function gsScrollPage(top, instant = false) {
    gsCancelNavigation();
    const root = document.scrollingElement || document.documentElement;
    const target = Math.max(0, Math.min(top, root.scrollHeight - root.clientHeight));
    const smooth = !instant && !gsNavigationMotion.matches && Math.abs(target - window.scrollY) > 1;
    gsNavigationPending = smooth;
    window.scrollTo({ top: target, behavior: smooth ? "smooth" : "instant" });
    if (smooth) gsNavigationTimer = setTimeout(gsFinishNavigation, 1800);
    scheduleScroll();
  }
  function gsNavigateSection(
    id,
    { detail = null, historyMode = "push", instant = false, focus = true } = {},
  ) {
    if (!gsSectionIds.has(id)) return false;
    const section = document.getElementById(id);
    if (!section) return false;
    closeMobileNav();
    gsCancelNavigation();
    // Measure after collapsing the mobile menu and after any search selection.
    const headerHeight = siteHeader?.getBoundingClientRect().height || 0;
    const available = Math.max(1, innerHeight - headerHeight);
    const rect = section.getBoundingClientRect();
    let top = window.scrollY + rect.top - headerHeight;
    if (id === "top") top = 0;
    else if (id !== "process" && id !== "information") top -= Math.max(0, (available - rect.height) / 2);
    // Reveal a specific search result on small screens or when it lies outside the section landing viewport.
    if (detail && detail !== section && section.contains(detail)) {
      const dr = detail.getBoundingClientRect();
      const dy = dr.top + window.scrollY;
      if (innerWidth < 1024 || dy < top + headerHeight || dy + dr.height > top + innerHeight) {
        top = dy - headerHeight - Math.max(0, (available - dr.height) / 2);
        top = Math.max(window.scrollY + rect.top - headerHeight, top);
      }
    }
    if (historyMode === "push" && location.hash !== "#" + id) {
      try {
        history.pushState(null, "", "#" + id);
      } catch (_) {
        /* file preview may restrict history */
      }
    }
    if (focus) {
      const target = detail && section.contains(detail) ? detail : section;
      if (!target.matches("a,button,input,textarea,select,[tabindex]")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    gsScrollPage(top, instant);
    return true;
  }
  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const id = link.getAttribute("href").slice(1);
    if (!gsSectionIds.has(id)) return;
    event.preventDefault();
    gsNavigateSection(id);
  });
  // Never fight a user's wheel, touch or navigation-key input.
  window.addEventListener("wheel", gsCancelNavigation, { passive: true });
  window.addEventListener("touchstart", gsCancelNavigation, { passive: true });
  window.addEventListener("pointerdown", gsCancelNavigation, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.target.closest("input,textarea,select,[contenteditable=true],[role=slider]")
    )
      return;
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key))
      gsCancelNavigation();
  });
  document.addEventListener("scrollend", (event) => {
    if (event.target === document) gsFinishNavigation();
  });
  gsNavigationMotion.addEventListener("change", gsCancelNavigation);
  window.addEventListener("popstate", () => {
    gsCancelNavigation();
    const id = location.hash.slice(1);
    if (!gsSectionIds.has(id)) return;
    // Let the browser finish restoring history, then align a known section.
    gsHistoryFrame = requestAnimationFrame(() => {
      gsHistoryFrame = 0;
      if (location.hash === "#" + id)
        gsNavigateSection(id, { historyMode: "none", instant: true, focus: false });
    });
  });
  // Initial direct links get a single layout-aware landing.
  let gsInitialAnchorCancelled = false;
  ["pointerdown", "wheel", "touchstart", "keydown", "popstate"].forEach((type) =>
    window.addEventListener(
      type,
      () => {
        gsInitialAnchorCancelled = true;
      },
      { once: true, passive: true },
    ),
  );
  function restoreAnchor() {
    const id = location.hash.slice(1);
    const nav = performance.getEntriesByType("navigation")[0];
    if (!gsInitialAnchorCancelled && gsSectionIds.has(id) && nav?.type !== "back_forward")
      gsNavigateSection(id, { historyMode: "none", instant: true, focus: false });
  }
  const alignAnchor = () =>
    document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(restoreAnchor)));
  if (document.readyState === "complete") alignAnchor();
  else window.addEventListener("load", alignAnchor, { once: true });

  // 9. ПЕРЕКЛЮЧАТЕЛЬ АРХИТЕКТУРЫ В HERO
  const archConfigs = {
    client: {
      text: gsT("Сайт или приложение: адаптивный интерфейс и понятный путь к заявке или заказу."),
      path: "M100 0 V16 H200 V32",
    },
    admin: {
      text: gsT("Админ-панель: управление контентом, заявками и заказами с разграничением доступа."),
      path: "M300 0 V16 H200 V32",
    },
    backend: {
      text: gsT("Сервер обрабатывает запросы, хранит данные и связывает продукт с внешними сервисами."),
      path: "M100 0 V16 H300 V0 M200 16 V32",
    },
  };
  function highlightArch(layer) {
    if (!archConfigs[layer]) return;
    const panel = document.getElementById("heroArchitecture");
    panel.querySelectorAll(".arch-tab").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.id === "arch-tab-" + layer));
    });
    panel.querySelectorAll(".arch-node").forEach((node) => {
      node.classList.toggle("is-active", node.id === "node-" + layer);
    });
    document.getElementById("archActivePath").setAttribute("d", archConfigs[layer].path);
    document.querySelector("#archCaption span").textContent = archConfigs[layer].text;
  }

  // 11. МОДАЛЬНЫЕ ОКНА И COMMAND PALETTE (CTRL+K)
  const gsDialogIds = ["cmdPalette", "cabinetModal", "legalModal"];
  let gsDialogState = null;
  function gsDialogControls(dialog) {
    return Array.from(
      dialog.querySelectorAll('a[href],button,input,select,textarea,[tabindex],[contenteditable="true"]'),
    ).filter(
      (el) =>
        el.tabIndex >= 0 &&
        !el.matches(":disabled") &&
        !el.closest("[inert],[hidden]") &&
        el.getClientRects().length &&
        getComputedStyle(el).visibility === "visible",
    );
  }
  function gsFocusDialog(dialog, preferred) {
    const target = preferred || gsDialogControls(dialog)[0] || dialog;
    if (target === dialog) dialog.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  function gsShowDialog(id, preferred) {
    if (!gsDialogIds.includes(id) || gsDialogState) return false;
    const dialog = document.getElementById(id);
    let trigger = document.activeElement;
    if (trigger?.closest("#mobileNav")) trigger = document.getElementById("mobileMenuToggle");
    closeMobileNav();
    const html = document.documentElement,
      body = document.body;
    const styles = [body.style.overflow, html.style.overflow, html.style.scrollbarGutter];
    // Preserve the existing scrollbar space rather than shifting the page.
    if (innerWidth > html.clientWidth) html.style.scrollbarGutter = "stable";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    const siblings = Array.from(body.children).filter(
      (el) =>
        el !== dialog &&
        !["SCRIPT", "STYLE", "LINK"].includes(el.tagName) &&
        el.id !== "gsContextTooltip" &&
        !el.inert,
    );
    gsDialogState = { dialog, trigger, styles, siblings };
    dialog.inert = false;
    dialog.setAttribute("aria-hidden", "false");
    dialog.classList.add("open");
    siblings.forEach((el) => {
      el.inert = true;
    });
    document.dispatchEvent(new Event("gs-dialog-change"));
    dialog.querySelector(".modal-scale").scrollTop = 0;
    gsFocusDialog(dialog, preferred);
    return true;
  }
  function gsHideDialog(restore = true) {
    if (!gsDialogState) return;
    const { dialog, trigger, styles, siblings } = gsDialogState;
    gsDialogState = null;
    siblings.forEach((el) => {
      el.inert = false;
    });
    [
      document.body.style.overflow,
      document.documentElement.style.overflow,
      document.documentElement.style.scrollbarGutter,
    ] = styles;
    if (restore) {
      const valid = (el) =>
        el &&
        el !== document.body &&
        el.isConnected &&
        !el.closest("[inert],[hidden]") &&
        el.getClientRects().length &&
        getComputedStyle(el).visibility === "visible";
      const fallback = Array.from(document.querySelectorAll("header button, header a[href]")).find(valid);
      const target = valid(trigger) ? trigger : fallback;
      if (target) target.focus({ preventScroll: true });
    }
    if (dialog.contains(document.activeElement)) document.activeElement.blur();
    dialog.inert = true;
    dialog.setAttribute("aria-hidden", "true");
    dialog.classList.remove("open");
    document.dispatchEvent(new Event("gs-dialog-change"));
  }
  function openModal(id) {
    if (id === "cmdPalette") {
      openCmdPalette();
      return;
    }
    gsShowDialog(id);
  }
  function openLegalModal(title) {
    if (gsDialogState) return;
    document.getElementById("legalModalTitle").textContent = title;
    gsShowDialog("legalModal");
  }
  // Site-wide search: a single registry with data from the actual sections.
  const cmdPalette = document.getElementById("cmdPalette");
  const cmdInput = document.getElementById("cmdInput");
  const cmdResults = document.getElementById("cmdResults");
  const cmdResultScroll = document.getElementById("cmdResultScroll");
  const cmdClear = document.getElementById("cmdClear");
  const cmdEntries = [];
  let cmdMatches = [],
    cmdActive = -1;
  const normalizeCmd = (value) =>
    String(value || "")
      .toLocaleLowerCase(gsLocale)
      .replace(/ё/g, "е")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  function gsRegisterSearchEntries(entries) {
    entries.forEach((entry) =>
      cmdEntries.push({
        ...entry,
        nameKey: normalizeCmd(entry.title),
        searchKey: normalizeCmd([entry.title, entry.kind, entry.keywords].join(" ")),
      }),
    );
  }
  const cmdSectionEntries = [
    ["top", gsT("Главная"), gsT("главный экран разработка цифровых продуктов")],
    ["services", gsT("Направления услуг"), gsT("услуги разработка сайты дизайн веб системы")],
    ["projects", gsT("Демонстрационные проекты"), gsT("примеры портфолио демо концепции")],
    ["approach", gsT("Инженерный подход"), gsT("архитектура технологии стек качество безопасность")],
    ["process", gsT("Процесс сотрудничества"), gsT("этапы работы проектирование разработка запуск")],
    ["about", gsT("О студии"), gsT("growth spot основатель исполнитель философия")],
    ["faq", gsT("Частые вопросы (FAQ)"), gsT("вопросы ответы условия сотрудничества")],
    ["contacts", gsT("Контакты"), gsT("связь email telegram заявка написать")],
    [
      "information",
      gsT("Информация и реквизиты"),
      gsT("ип инн огрнип документы оферта политика оплата юридические сведения"),
    ],
  ];
  gsRegisterSearchEntries(
    cmdSectionEntries.map(([section, title, keywords]) => ({
      title,
      keywords,
      section,
      kind: gsT("Раздел"),
      default: true,
    })),
  );
  gsRegisterSearchEntries([
    {
      title: gsT("Обсудить проект"),
      kind: gsT("Действие"),
      keywords: gsT("заявка консультация заказ начать"),
      default: true,
      section: "contacts",
    },
    {
      title: gsT("Личный кабинет"),
      kind: gsT("Действие"),
      keywords: gsT("авторизация вход аккаунт login"),
      default: true,
      action: () => openModal("cabinetModal"),
    },
  ]);
  function setCmdActive(index, reveal = false) {
    cmdActive = cmdMatches.length ? Math.max(0, Math.min(cmdMatches.length - 1, index)) : -1;
    Array.from(cmdResults.children).forEach((el, i) =>
      el.setAttribute("aria-selected", String(i === cmdActive)),
    );
    if (cmdActive < 0) {
      cmdInput.removeAttribute("aria-activedescendant");
      return;
    }
    const active = cmdResults.children[cmdActive];
    cmdInput.setAttribute("aria-activedescendant", active.id);
    if (reveal) {
      const r = active.getBoundingClientRect(),
        box = cmdResultScroll.getBoundingClientRect();
      if (r.top < box.top) cmdResultScroll.scrollTop += r.top - box.top;
      else if (r.bottom > box.bottom) cmdResultScroll.scrollTop += r.bottom - box.bottom;
    }
  }
  function filterCommands(q) {
    const query = normalizeCmd(q),
      tokens = query.split(" ").filter(Boolean);
    cmdMatches = query
      ? cmdEntries
          .filter((e) => tokens.every((t) => e.searchKey.includes(t)))
          .map((entry, order) => ({
            entry,
            order,
            score:
              (entry.nameKey === query
                ? 100
                : entry.nameKey.startsWith(query)
                  ? 60
                  : entry.nameKey.includes(query)
                    ? 40
                    : 0) +
              tokens.filter((t) => entry.nameKey.includes(t)).length * 5,
          }))
          .sort((a, b) => b.score - a.score || a.order - b.order)
          .map((x) => x.entry)
      : cmdEntries.filter((e) => e.default);
    const fragment = document.createDocumentFragment();
    cmdMatches.forEach((entry, i) => {
      const opt = document.createElement("div");
      opt.id = "gs-cmd-option-" + i;
      opt.className = "cmd-option";
      opt.setAttribute("role", "option");
      opt.setAttribute("aria-selected", "false");
      const title = document.createElement("span");
      title.className = "cmd-title";
      title.textContent = entry.title;
      const kind = document.createElement("span");
      kind.className = "cmd-kind";
      kind.textContent = entry.kind;
      opt.append(title, kind);
      opt.addEventListener("pointermove", (e) => {
        if (e.pointerType === "mouse" && cmdActive !== i) setCmdActive(i);
      });
      opt.addEventListener("mousedown", (e) => e.preventDefault());
      opt.addEventListener("click", () => activateCmdEntry(entry));
      fragment.append(opt);
    });
    cmdResults.replaceChildren(fragment);
    cmdResultScroll.scrollTop = 0;
    document.getElementById("cmdEmpty").hidden = cmdMatches.length !== 0;
    document.getElementById("cmdStatus").textContent = query
      ? `${gsT("Найдено: ")}${cmdMatches.length}`
      : gsT("Быстрые переходы");
    cmdClear.classList.toggle("hidden", !q);
    setCmdActive(0);
  }
  function openCmdPalette() {
    if (gsDialogState?.dialog === cmdPalette) {
      cmdInput.focus({ preventScroll: true });
      return;
    }
    if (gsDialogState) return;
    cmdInput.value = "";
    cmdInput.setAttribute("aria-expanded", "true");
    filterCommands("");
    if (!gsShowDialog("cmdPalette", cmdInput)) return;
    document
      .querySelectorAll('[aria-controls="cmdPalette"]')
      .forEach((el) => el.setAttribute("aria-expanded", "true"));
  }
  function closeCmdPalette(restore = true) {
    if (gsDialogState?.dialog !== cmdPalette) return;
    cmdInput.setAttribute("aria-expanded", "false");
    cmdInput.removeAttribute("aria-activedescendant");
    document
      .querySelectorAll('[aria-controls="cmdPalette"]')
      .forEach((el) => el.setAttribute("aria-expanded", "false"));
    gsHideDialog(restore);
  }
  function activateCmdEntry(entry) {
    if (!entry || !cmdPalette.classList.contains("open")) return;
    if (entry.action) {
      closeCmdPalette();
      entry.action();
      return;
    }
    closeCmdPalette(false);
    const section = document.getElementById(entry.section);
    if (!section) return;
    // Search-driven accordion changes settle synchronously before measuring the landing.
    const prepareAccordion = entry.section === "services" && entry.select;
    if (prepareAccordion) section.classList.add("gs-anchor-preparing");
    try {
      const target = entry.select?.() || section;
      gsNavigateSection(entry.section, { detail: target });
    } finally {
      if (prepareAccordion) section.classList.remove("gs-anchor-preparing");
    }
  }
  cmdInput.addEventListener("input", () => filterCommands(cmdInput.value));
  cmdClear.addEventListener("click", () => {
    cmdInput.value = "";
    filterCommands("");
    cmdInput.focus({ preventScroll: true });
  });
  cmdInput.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdMatches.length)
        setCmdActive(
          (cmdActive + (e.key === "ArrowDown" ? 1 : -1) + cmdMatches.length) % cmdMatches.length,
          true,
        );
    } else if (e.key === "Enter") {
      e.preventDefault();
      activateCmdEntry(cmdMatches[cmdActive]);
    }
  });
  function closeAllModals() {
    if (gsDialogState?.dialog === cmdPalette) closeCmdPalette();
    else gsHideDialog();
  }

  document.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (e.repeat) return;
      cmdPalette.classList.contains("open") ? closeCmdPalette() : openCmdPalette();
    } else if (e.key === "Escape") {
      if (gsDialogState) {
        e.preventDefault();
        closeAllModals();
        return;
      }
      const mobileNav = document.getElementById("mobileNav");
      if (!mobileNav.classList.contains("hidden")) {
        const restoreFocus = mobileNav.contains(document.activeElement);
        closeMobileNav();
        if (restoreFocus) document.getElementById("mobileMenuToggle").focus({ preventScroll: true });
      }
    } else if (e.key === "Tab" && gsDialogState) {
      const dialog = gsDialogState.dialog,
        controls = gsDialogControls(dialog);
      if (!controls.length) {
        e.preventDefault();
        gsFocusDialog(dialog);
        return;
      }
      const first = controls[0],
        last = controls.at(-1),
        active = document.activeElement;
      if (
        !controls.includes(active) ||
        (e.shiftKey && active === first) ||
        (!e.shiftKey && active === last)
      ) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
  });
  document.addEventListener("focusin", (e) => {
    if (gsDialogState && !gsDialogState.dialog.contains(e.target)) gsFocusDialog(gsDialogState.dialog);
  });
  gsDialogIds.forEach((id) => {
    const dialog = document.getElementById(id);
    let startedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      startedOutside = e.target === dialog && e.button === 0;
    });
    dialog.addEventListener("pointercancel", () => {
      startedOutside = false;
    });
    dialog.addEventListener("click", (e) => {
      if (gsDialogState?.dialog === dialog && e.target === dialog && startedOutside) closeAllModals();
      startedOutside = false;
    });
  });

  // 12. МОБИЛЬНОЕ МЕНЮ, FAQ, ВАЛИДАЦИЯ И КОПИРОВАНИЕ
  function toggleMobileNav() {
    const nav = document.getElementById("mobileNav");
    const btn = document.getElementById("mobileMenuToggle");
    const isHidden = nav.classList.contains("hidden");
    nav.classList.toggle("hidden");
    btn.setAttribute("aria-expanded", String(isHidden));
  }
  function closeMobileNav() {
    document.getElementById("mobileNav").classList.add("hidden");
    document.getElementById("mobileMenuToggle").setAttribute("aria-expanded", "false");
  }

  // 13. КАСКАДНЫЙ REVEAL ПРИ ПРОКРУТКЕ
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal-stagger").forEach((el) => revealObserver.observe(el));

  return {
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
  };
}
