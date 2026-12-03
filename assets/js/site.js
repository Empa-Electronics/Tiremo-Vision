// Tiremo Vision: shared behaviour for every page (reveal on scroll, count-up, lit text,
// pipeline progress, active nav links). Page-specific code lives in each page.
(function () {
  const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  /* ---- count-up: animates the number in any .cu element ---- */
  function countUp(el) {
    const t = el.firstChild;
    if (!t || t.nodeType !== 3) return;
    const raw = t.textContent.trim();
    if (!/^\d+(\.\d+)?$/.test(raw)) return;
    const dec = (raw.split(".")[1] || "").length, target = parseFloat(raw), dur = 1600;
    let t0 = null, done = false;
    const tick = (now) => {
      if (done) return;
      if (t0 === null) t0 = now;
      const k = clamp((now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      t.textContent = k < 1 ? (target * e).toFixed(dec) : raw;
      if (k < 1) requestAnimationFrame(tick); else done = true;
    };
    requestAnimationFrame(tick);
    setTimeout(() => { done = true; t.textContent = raw; }, dur + 400);
  }

  /* ---- reveal on scroll ---- */
  const revealAll = () => document.querySelectorAll(".reveal, .in-view").forEach((el) => el.classList.add("in"));
  if (!REDUCE && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      el.querySelectorAll(".cu").forEach(countUp);
      io.unobserve(el);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal, .in-view").forEach((el) => io.observe(el));
    const steps = document.getElementById("steps");
    if (steps) {
      const sio = new IntersectionObserver((en) => { if (en[0].isIntersecting) { steps.classList.add("in"); sio.disconnect(); } }, { threshold: 0.4 });
      sio.observe(steps);
    }
  } else {
    revealAll();
    const steps = document.getElementById("steps");
    if (steps) steps.classList.add("in");
  }

  /* ---- lit text: words light up as the paragraph scrolls through ---- */
  const lit = [...document.querySelectorAll("[data-lit]")].map((root) => {
    (function split(node) {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement("span");
            s.className = "w" + (node.hasAttribute && node.hasAttribute("data-g") ? " g" : "");
            s.textContent = part;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) split(n);
      });
    })(root);
    return { root, words: [...root.querySelectorAll(".w")] };
  });

  /* ---- pipelines: the line fills and steps light up as you scroll ---- */
  const pipes = [...document.querySelectorAll(".pipe")].map((p) => ({ p, fill: p.querySelector(".fill"), items: [...p.querySelectorAll("li")] }));
  if (REDUCE) pipes.forEach(({ p, items }) => { p.style.setProperty("--p", 1); items.forEach((li) => li.classList.add("on")); });

  /* ---- active nav links for in-page anchors ---- */
  const navLinks = [...document.querySelectorAll(".gnav nav a, .lnav nav a")].filter((a) => a.getAttribute("href").startsWith("#"));
  const navTargets = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

  let ticking = false;
  function onScroll() {
    ticking = false;
    const vh = innerHeight;
    if (!REDUCE) {
      lit.forEach(({ root, words }) => {
        const r = root.getBoundingClientRect();
        const q = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.4));
        const on = Math.round(q * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < on));
      });
      pipes.forEach(({ p, fill, items }) => {
        const line = vh * 0.62, r = p.getBoundingClientRect();
        p.style.setProperty("--p", clamp((line - r.top - 24) / Math.max(1, r.height - 48)).toFixed(4));
        items.forEach((li) => li.classList.toggle("on", li.getBoundingClientRect().top + 24 < line));
      });
    }
    let cur = -1;
    navTargets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < vh * 0.45) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle("active", i === cur));
    document.dispatchEvent(new CustomEvent("tv:scroll", { detail: { vh } }));
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  window.TVUI = { REDUCE, countUp, refresh: onScroll };
})();
