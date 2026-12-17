export function initAbout({ gsT }) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Пословное проявление манифеста при прокрутке (#44)
  const manifestoEl = document.getElementById("aboutManifesto");
  let manifestoWords = [];

  if (manifestoEl) {
    const words = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = words
      .map((w) => {
        const isAccent = w.includes(gsT("цифровых")) || w.includes(gsT("продуктов"));
        return `<span class="scroll-word" data-accent="${isAccent ? "1" : "0"}">${w}</span>`;
      })
      .join(" ");
    manifestoWords = Array.from(manifestoEl.querySelectorAll(".scroll-word"));
  }

  let scrollTicking = false,
    lastLitLimit = -1;
  function updateAboutScrollHighlight() {
    scrollTicking = false;
    if (!manifestoEl || !manifestoWords.length || prefersReducedMotion) return;

    const rect = manifestoEl.getBoundingClientRect();
    const start = window.innerHeight * 0.92;
    const end = window.innerHeight * 0.35;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
    const litLimit = Math.floor(progress * manifestoWords.length);
    if (litLimit === lastLitLimit) return;
    lastLitLimit = litLimit;

    manifestoWords.forEach((word, idx) => {
      if (idx <= litLimit) {
        word.classList.add(word.getAttribute("data-accent") === "1" ? "lit-accent" : "lit");
      } else {
        word.classList.remove("lit", "lit-accent");
      }
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateAboutScrollHighlight);
        scrollTicking = true;
      }
    },
    { passive: true },
  );
  updateAboutScrollHighlight();

  // 2. Единая связанная цепочка принципов + бегущий ток до точки обрыва + микро-искры
  const circuitContainer = document.getElementById("principlesCircuit");
  const liveBus = document.getElementById("circuitLiveBus");
  const sparkCanvas = document.getElementById("sparkCanvas");
  const sctx = sparkCanvas ? sparkCanvas.getContext("2d") : null;
  const nodes = Array.from(document.querySelectorAll("#about .principle-node"));
  const statusText = document.getElementById("circuitStatusText");
  const philoCard = document.getElementById("philosophyCard");
  const philoBadge = document.getElementById("philoStateBadge");
  const philoDot = document.getElementById("philoDot");
  const philoText = document.getElementById("philoText");

  const breakMessages = [
    gsT("Без прямого контакта теряется понимание задачи"),
    gsT("Без личной ответственности размывается контроль качества"),
    gsT("Без прозрачности нарушаются сроки и ожидания"),
    gsT("Без обоснования стек усложняет поддержку"),
    gsT("Без задела на рост продукт придётся переделывать"),
  ];

  let activeBreakIndex = null;
  let cw = 0,
    ch = 0;
  let pulseY = 22;
  let sparks = [];
  let isCircuitVisible = false;
  let sparkRaf = null;

  function resizeSparkCanvas() {
    if (!sparkCanvas || !circuitContainer) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = circuitContainer.offsetWidth;
    ch = circuitContainer.offsetHeight;
    sparkCanvas.width = cw * dpr;
    sparkCanvas.height = ch * dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeSparkCanvas);
  resizeSparkCanvas();

  // Координата Y точки разрыва внутри контейнера
  function getNodeDotCenterY(index) {
    const node = nodes[index];
    if (!node || !circuitContainer) return ch - 22;
    const dot = node.querySelector(".node-dot");
    const cRect = circuitContainer.getBoundingClientRect();
    const dRect = dot.getBoundingClientRect();
    return dRect.top - cRect.top + dRect.height / 2;
  }

  // Генерация пучка микро-искр в точке (x, y)
  function spawnSparks(x, y, count = 8) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 1.6 - Math.PI * 0.3; // вправо и вниз/вверх от шины
      const speed = 0.9 + Math.random() * 2.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        life: 1,
        decay: 0.04 + Math.random() * 0.035,
        size: 1.2 + Math.random() * 1.3,
        isHot: Math.random() > 0.35,
      });
    }
  }

  function renderCircuitSparks() {
    if (!isCircuitVisible || !sctx || document.hidden || prefersReducedMotion) {
      sparkRaf = null;
      return;
    }

    sctx.clearRect(0, 0, cw, ch);

    const busX = 28; // центр 2px шины (left: 27px + 1px)
    const startY = 22;
    const endY = activeBreakIndex !== null ? getNodeDotCenterY(activeBreakIndex) : ch - 22;

    if (!prefersReducedMotion && endY > startY + 4) {
      // Движение импульса тока сверху до точки обрыва (или до конца шины)
      pulseY += 2.3;
      if (pulseY >= endY) {
        // Если цепь разорвана — импульс бьёт в точку обрыва и высекает искры
        if (activeBreakIndex !== null) {
          spawnSparks(busX, endY, 7);
        }
        pulseY = startY;
      }

      // Отрисовка светящегося импульса тока на шине
      const tailLen = Math.min(36, pulseY - startY);
      if (tailLen > 2) {
        const grad = sctx.createLinearGradient(0, pulseY - tailLen, 0, pulseY);
        grad.addColorStop(0, "rgba(239, 68, 68, 0)");
        grad.addColorStop(0.65, "rgba(239, 68, 68, 0.95)");
        grad.addColorStop(1, "#FFFFFF");

        sctx.beginPath();
        sctx.moveTo(busX, pulseY - tailLen);
        sctx.lineTo(busX, pulseY);
        sctx.strokeStyle = grad;
        sctx.lineWidth = 2.2;
        sctx.lineCap = "round";
        sctx.stroke();
      }
    }

    // Отрисовка и физика разлетающихся искр
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.08; // лёгкая гравитация
      s.vx *= 0.96;
      s.life -= s.decay;

      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      sctx.beginPath();
      sctx.moveTo(s.x, s.y);
      sctx.lineTo(s.x - s.vx * 1.8, s.y - s.vy * 1.8);
      sctx.strokeStyle = s.isHot ? `rgba(255, 255, 255, ${s.life})` : `rgba(239, 68, 68, ${s.life})`;
      sctx.lineWidth = s.size;
      sctx.lineCap = "round";
      sctx.stroke();
    }

    sparkRaf = requestAnimationFrame(renderCircuitSparks);
  }

  const circuitVisObs = new IntersectionObserver(
    (entries) => {
      isCircuitVisible = entries[0].isIntersecting;
      if (isCircuitVisible && sparkRaf === null && !document.hidden && !prefersReducedMotion) {
        resizeSparkCanvas();
        sparkRaf = requestAnimationFrame(renderCircuitSparks);
      } else if (!isCircuitVisible && sparkRaf !== null) {
        cancelAnimationFrame(sparkRaf);
        sparkRaf = null;
      }
    },
    { threshold: 0.05 },
  );
  if (circuitContainer) circuitVisObs.observe(circuitContainer);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && sparkRaf !== null) {
      cancelAnimationFrame(sparkRaf);
      sparkRaf = null;
    } else if (!document.hidden && isCircuitVisible && sparkRaf === null && !prefersReducedMotion && sctx) {
      sparkRaf = requestAnimationFrame(renderCircuitSparks);
    }
  });

  function breakCircuitAt(index) {
    const isNewBreak = activeBreakIndex !== index;
    activeBreakIndex = index;

    const breakY = getNodeDotCenterY(index);
    if (liveBus) {
      liveBus.style.height = `${Math.max(0, breakY - 22)}px`;
    }

    // Мгновенный выброс искр при наведении на узел разрыва
    if (isNewBreak) {
      spawnSparks(28, breakY, 10);
      if (pulseY > breakY) pulseY = 22;
    }

    nodes.forEach((node, idx) => {
      node.classList.remove("is-connected", "is-isolated", "is-unpowered");
      if (idx < index) {
        node.classList.add("is-connected");
      } else if (idx === index) {
        node.classList.add("is-isolated");
      } else {
        node.classList.add("is-unpowered");
      }
    });

    statusText.textContent = `${gsT("✕ Обрыв на узле 0")}${index + 1} · ${breakMessages[index]}`;
    statusText.classList.replace("text-[#EF4444]", "text-[#94A3B8]");

    philoCard.classList.add("is-degraded");
    philoBadge.textContent = `${gsT("Цепь разомкнута · ")}${index}/5`;
    philoDot.classList.replace("bg-[#EF4444]", "bg-[#64748B]");
    philoText.style.opacity = "0.5";
  }

  function restoreCircuit() {
    activeBreakIndex = null;
    if (liveBus) {
      liveBus.style.height = "calc(100% - 44px)";
    }

    nodes.forEach((node) => {
      node.classList.remove("is-isolated", "is-unpowered");
      node.classList.add("is-connected");
    });

    statusText.textContent = gsT("● Контур замкнут · Все 5 принципов работают в связке");
    statusText.classList.replace("text-[#94A3B8]", "text-[#EF4444]");

    philoCard.classList.remove("is-degraded");
    philoBadge.textContent = gsT("Единое целое · 5/5");
    philoDot.classList.replace("bg-[#64748B]", "bg-[#EF4444]");
    philoText.style.opacity = "1";
  }

  function toggleCircuitTouch(index) {
    if (activeBreakIndex === index) {
      restoreCircuit();
    } else {
      breakCircuitAt(index);
    }
  }

  // 3. Каскадный Reveal при появлении в области видимости
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll("#about .about-reveal").forEach((el) => revealObs.observe(el));

  return { breakCircuitAt, restoreCircuit, toggleCircuitTouch };
}
