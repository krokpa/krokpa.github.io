/* ==========================================================================
   PROJETS — carrousel, tiroir de détail, lightbox (bilingue)
   ========================================================================== */
(function () {
  "use strict";
  const KY = window.KY;
  const DATA = window.KY_PROJECTS || [];
  if (!KY || !DATA.length) return;
  const { $, $$, reduceMotion } = KY;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tx = (p) => p.t[KY.lang()] || p.t.fr;

  /* ---------- Vitrine : index + scène animée ---------- */
  const psEl = $("#ps");
  const listEl = $("#ps-list");
  const stage = $("#ps-stage");
  const devEl = $("#ps-devices");
  const infoEl = $("#ps-info");
  const bigEl = $("#ps-big");
  const filtersEl = $("#pfilters");
  const FILTERS = ["all", "web", "mobile", "api"];
  const AUTO_MS = 7000;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const narrow = matchMedia("(max-width: 899px)");
  const ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6l-6 6 6 6"/></svg>';
  const ARROW_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>';

  let filter = "all", cur = 0, list = [], auto = null, manual = false, inView = false, revealed = false, parallaxOn = false, hoverT = null;
  let tilt = null;

  const shown = () => DATA.filter((p) => filter === "all" || (p.platforms || []).includes(filter));
  const num = (i) => String(i + 1).padStart(2, "0");

  function renderFilters() {
    filtersEl.innerHTML = FILTERS.map((f) => {
      const n = DATA.filter((p) => f === "all" || (p.platforms || []).includes(f)).length;
      return `<button type="button" class="pfilter${f === filter ? " is-on" : ""}" data-filter="${f}" aria-pressed="${f === filter}">${esc(KY.t("p." + f))}<b>${n}</b></button>`;
    }).join("");
  }

  function listHTML() {
    return list.map((p, i) => `<li role="presentation"><button type="button" role="tab" class="psi${i === cur ? " is-on" : ""}" data-i="${i}" aria-selected="${i === cur}" tabindex="${i === cur ? 0 : -1}"><span class="psi__n">${num(i)}</span><span class="psi__t"><b>${esc(p.name)}</b><small>${esc(tx(p).tagline)}</small></span><span class="psi__bar"><i></i></span></button></li>`).join("");
  }

  function devicesHTML(p) {
    const ph = (p.mobile || []).slice(0, 2);
    const phones = ph.map((src, k) => `<div class="dv dv--phone dv--p${k}" data-open><div class="dv__float"><div class="phone__screen"><img src="${esc(src)}" alt="" decoding="async" draggable="false"></div></div></div>`).join("");
    return `<div class="dv dv--browser${ph.length ? "" : " is-solo"}" data-open role="button" tabindex="0" aria-label="${esc(KY.t("p.open"))} : ${esc(p.name)}"><div class="bw"><div class="bw__bar"><i></i><i></i><i></i><span>${esc(p.name)}</span></div><div class="bw__view"><img src="${esc(p.cover)}" alt="${esc(p.name)}" decoding="async" draggable="false"></div></div></div>${phones}`;
  }

  function infoHTML(p) {
    const t = tx(p);
    return `<div class="si__top"><span>${esc(t.kind)}</span><span class="si__period">${esc(t.period)}</span></div>
      <h3 class="si__name">${esc(p.name)}</h3>
      <p class="si__lead">${esc(t.lead)}</p>
      <div class="si__foot"><div class="chips">${p.tags.slice(0, 4).map((g) => `<span class="chip">${esc(g)}</span>`).join("")}</div>
      <div class="si__actions"><button type="button" class="si__cta" data-open>${esc(KY.t("p.case"))} ${ARROW_R}</button>
      <div class="si__nav"><button type="button" data-dir="-1" aria-label="${esc(KY.t("p.prev"))}">${ARROW_L}</button><button type="button" data-dir="1" aria-label="${esc(KY.t("p.next"))}">${ARROW_R}</button></div></div></div>`;
  }

  function bindTilt() {
    const bw = devEl.querySelector(".dv--browser");
    const phones = [...devEl.querySelectorAll(".dv--phone")];
    if (!fine || reduceMotion || !bw) { tilt = null; return; }
    gsap.set(bw, { transformPerspective: 1400 });
    tilt = {
      ry: gsap.quickTo(bw, "rotateY", { duration: 0.8, ease: "power3.out" }),
      rx: gsap.quickTo(bw, "rotateX", { duration: 0.8, ease: "power3.out" }),
      ph: phones.map((el, k) => ({ x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }), k })),
    };
  }

  function paint(p, i, hidden) {
    devEl.innerHTML = devicesHTML(p);
    infoEl.innerHTML = infoHTML(p);
    bigEl.textContent = num(i);
    stage.dataset.id = p.id;
    parallaxOn = false;
    bindTilt();
    if (hidden) gsap.set([...devEl.children, ...infoEl.children, bigEl], { opacity: 0 });
  }

  function enter(dir) {
    const bw = devEl.querySelector(".dv--browser");
    const phones = devEl.querySelectorAll(".dv--phone");
    if (reduceMotion) { gsap.set([...devEl.children, ...infoEl.children, bigEl], { opacity: 1 }); return; }
    gsap.fromTo(bw, { opacity: 0, x: 90 * dir, rotateY: -16 * dir, rotateX: 0, scale: 0.92 }, { opacity: 1, x: 0, rotateY: 0, scale: 1, duration: 1.1, ease: "expo.out", overwrite: true });
    gsap.fromTo(phones, { opacity: 0, y: 110, rotate: (k) => (k ? 16 : -14) }, { opacity: 1, y: 0, rotate: (k) => (k ? 5 : -4), duration: 1.2, ease: "expo.out", stagger: 0.14, delay: 0.18, overwrite: true });
    gsap.fromTo(infoEl.children, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: 0.12, overwrite: true });
    gsap.fromTo(bigEl, { opacity: 0, x: -50 * dir }, { opacity: 1, x: 0, duration: 1, ease: "expo.out", overwrite: true });
    gsap.delayedCall(1.2, () => { parallaxOn = true; });
  }

  function syncList() {
    $$(".psi", listEl).forEach((b) => {
      const on = +b.dataset.i === cur;
      b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
    });
    gsap.set($$(".psi__bar i", listEl), { clearProps: "transform" });
    const btn = $(".psi.is-on", listEl);
    if (btn && narrow.matches && listEl.scrollWidth > listEl.clientWidth) listEl.scrollTo({ left: btn.parentElement.offsetLeft - (listEl.clientWidth - btn.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* Rotation automatique (s'arrête dès que l'utilisateur interagit) */
  function stopAuto(perm) {
    if (auto) { auto.kill(); auto = null; }
    if (perm) { manual = true; psEl.classList.add("is-manual"); }
  }
  function startAuto() {
    stopAuto();
    if (reduceMotion || manual || !inView || list.length < 2) return;
    const bar = $(".psi.is-on .psi__bar i", listEl);
    if (!bar) return;
    gsap.set(bar, { scaleX: 0 });
    auto = gsap.to(bar, { scaleX: 1, duration: AUTO_MS / 1000, ease: "none", onComplete: () => go((cur + 1) % list.length, false) });
  }

  function go(i, user) {
    if (!list.length) return;
    i = (i + list.length) % list.length;
    if (user) stopAuto(true);
    if (i === cur) return;
    const dir = i > cur ? 1 : -1;
    cur = i;
    syncList();
    if (reduceMotion) { paint(list[cur], cur); return; }
    parallaxOn = false;
    gsap.to([...devEl.children, ...infoEl.children], {
      opacity: 0, y: -16, duration: 0.24, ease: "power2.in", overwrite: true,
      onComplete: () => { paint(list[cur], cur, true); enter(dir); startAuto(); },
    });
  }

  function renderAll(animate, keep) {
    list = shown();
    if (!keep || cur >= list.length) cur = 0;
    renderFilters();
    listEl.innerHTML = listHTML();
    paint(list[cur], cur, animate && !reduceMotion);
    if (animate) {
      if (!reduceMotion) { gsap.from($$(".psi", listEl), { opacity: 0, x: -24, duration: 0.7, ease: "expo.out", stagger: 0.05, clearProps: "opacity,transform" }); }
      enter(1);
    }
  }

  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b || b.dataset.filter === filter) return;
    filter = b.dataset.filter; cur = 0; stopAuto(true);
    renderAll(true, false);
  });

  listEl.addEventListener("click", (e) => { const b = e.target.closest(".psi"); if (b) go(+b.dataset.i, true); });
  if (fine) {
    listEl.addEventListener("pointerover", (e) => {
      const b = e.target.closest(".psi");
      if (!b || narrow.matches) return;
      clearTimeout(hoverT);
      hoverT = setTimeout(() => go(+b.dataset.i, true), 140);
    });
    listEl.addEventListener("pointerleave", () => clearTimeout(hoverT));
  }
  listEl.addEventListener("keydown", (e) => {
    const k = e.key;
    let n = null;
    if (k === "ArrowDown" || k === "ArrowRight") n = cur + 1;
    else if (k === "ArrowUp" || k === "ArrowLeft") n = cur - 1;
    else if (k === "Home") n = 0;
    else if (k === "End") n = list.length - 1;
    if (n === null) return;
    e.preventDefault(); go(n, true);
    const b = $(".psi.is-on", listEl); b && b.focus({ preventScroll: true });
  });

  stage.addEventListener("click", (e) => {
    const d = e.target.closest("[data-dir]");
    if (d) { go(cur + +d.dataset.dir, true); return; }
    if (e.target.closest("[data-open]") && list[cur]) open(list[cur].id);
  });
  stage.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".dv--browser") && list[cur]) { e.preventDefault(); open(list[cur].id); }
  });

  /* Parallaxe souris sur la scène */
  stage.addEventListener("pointermove", (e) => {
    if (!tilt || !parallaxOn || e.pointerType !== "mouse") return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    tilt.ry(nx * 9); tilt.rx(-ny * 7);
    tilt.ph.forEach((p) => { p.x(nx * (p.k ? -34 : -22)); p.y(ny * (p.k ? -22 : -16)); });
  });
  stage.addEventListener("pointerleave", () => {
    if (!tilt) return;
    tilt.ry(0); tilt.rx(0); tilt.ph.forEach((p) => { p.x(0); p.y(0); });
  });
  psEl.addEventListener("pointerenter", () => { if (auto && fine) auto.pause(); });
  psEl.addEventListener("pointerleave", () => { if (auto && fine) auto.resume(); });

  /* Révélation au scroll + pause hors écran */
  renderAll(false, false);
  if (!reduceMotion) gsap.set([...devEl.children, ...infoEl.children, bigEl], { opacity: 0 });
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      inView = en.isIntersecting;
      if (inView && !revealed) { revealed = true; enter(1); startAuto(); }
      else if (inView) { auto ? auto.resume() : startAuto(); }
      else if (auto) auto.pause();
    });
  }, { threshold: 0.35 }).observe(stage);

  /* ---------- Tiroir ---------- */
  const drawer = $(".drawer");
  const panel = $(".drawer__panel");
  const scrim = $(".drawer__scrim");
  const body = $(".drawer__body");
  let lastFocus = null, isOpen = false, currentId = null;

  const block = (title, html) => (html ? `<div class="d-block"><h3>${esc(title)}</h3><div>${html}</div></div>` : "");
  const ul = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
  const LABELS = {
    fr: { ctx: "Contexte", pb: "Problématique", sol: "Solution", feat: "Fonctionnalités", me: "Ma contribution", tech: "Particularités techniques", stack: "Stack" },
    en: { ctx: "Context", pb: "Problem", sol: "Solution", feat: "Key features", me: "My contribution", tech: "Technical highlights", stack: "Stack" },
  };

  function render(p) {
    const t = tx(p), L = LABELS[KY.lang()] || LABELS.fr;
    body.innerHTML = `
      <div class="d-kicker"><span>${esc(t.kind)}</span><span>${esc(t.period)}</span></div>
      <h2 class="d-title" id="drawer-title">${esc(p.name)}</h2>
      <p class="d-lead">${esc(t.lead)}</p>
      <span class="d-status">${esc(t.status)}</span>
      ${t.context ? block(L.ctx, `<p>${esc(t.context)}</p>`) : ""}${t.problem ? block(L.pb, `<p>${esc(t.problem)}</p>`) : ""}${t.solution ? block(L.sol, `<p>${esc(t.solution)}</p>`) : ""}
      ${block(L.feat, ul(t.features))}${block(L.me, ul(t.contribution))}${block(L.tech, ul(t.technical))}
      ${p.stack && p.stack.length ? block(L.stack, `<div class="d-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>`) : ""}
      ${p.mobile && p.mobile.length ? `<div class="d-block"><h3>${esc(KY.t("p.mobileTitle"))}</h3><div class="d-phones" data-lenis-prevent>${p.mobile.map((g, i) => `<figure class="phone" data-zoom="${esc(g)}"><div class="phone__screen"><img src="${esc(g)}" alt="${esc(p.name)} mobile ${i + 1}" loading="lazy" decoding="async"></div></figure>`).join("")}</div></div>` : ""}
      ${p.gallery && p.gallery.length ? `<div class="d-gallery">${p.gallery.map((g, i) => `<figure data-zoom="${esc(g)}"><img src="${esc(g)}" alt="${esc(p.name)} ${i + 1}" loading="lazy" decoding="async"></figure>`).join("")}</div>` : ""}
      ${t.note ? `<p style="margin-top:2rem;color:var(--muted);font-size:.85rem">${esc(t.note)}</p>` : ""}`;
    $(".drawer__close").textContent = KY.t("p.close");
    panel.scrollTop = 0;
  }

  function open(id, push = true) {
    const p = DATA.find((x) => x.id === id);
    if (!p || isOpen) return;
    isOpen = true; currentId = id; lastFocus = document.activeElement;
    render(p);
    KY.lockScroll();
    drawer.style.visibility = "visible"; drawer.setAttribute("aria-hidden", "false");
    if (push) history.replaceState(null, "", "#projet-" + id);
    gsap.timeline()
      .to(scrim, { opacity: 1, duration: reduceMotion ? 0 : 0.5 })
      .fromTo(panel, { x: 0, xPercent: 101 }, { xPercent: 0, duration: reduceMotion ? 0 : 0.9, ease: "expo.out", overwrite: true }, 0)
      .from(body.children, { opacity: 0, y: 30, duration: reduceMotion ? 0 : 0.8, ease: "power3.out", stagger: 0.05 }, 0.25);
    $(".drawer__close").focus({ preventScroll: true });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false; currentId = null;
    history.replaceState(null, "", location.pathname + location.search + "#projets");
    gsap.timeline({ onComplete: () => { drawer.style.visibility = "hidden"; drawer.setAttribute("aria-hidden", "true"); KY.unlockScroll(); lastFocus && lastFocus.focus({ preventScroll: true }); } })
      .to(panel, { xPercent: 101, duration: reduceMotion ? 0 : 0.7, ease: "expo.inOut" })
      .to(scrim, { opacity: 0, duration: reduceMotion ? 0 : 0.4 }, 0.15);
  }

  gsap.set(panel, { x: 0, xPercent: 101 });
  $(".drawer__close").addEventListener("click", close);
  scrim.addEventListener("click", close);
  panel.setAttribute("data-lenis-prevent", "");
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if ($(".lightbox.is-open")) closeLightbox(); else close(); }
    if (e.key === "Tab" && isOpen) {
      const f = $$("button, a[href], [tabindex]:not([tabindex='-1'])", panel).filter((x) => !x.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Lightbox ---------- */
  const lb = $(".lightbox");
  const lbImg = lb && $("img", lb);
  function closeLightbox() { lb.classList.remove("is-open"); lbImg.src = ""; }
  drawer.addEventListener("click", (e) => {
    const f = e.target.closest("[data-zoom]");
    if (!f || !lb) return;
    lbImg.src = f.dataset.zoom; lb.classList.add("is-open");
  });
  lb && lb.addEventListener("click", closeLightbox);

  /* ---------- Langue ---------- */
  document.addEventListener("ky:lang", () => {
    renderAll(false, true);
    if (isOpen && currentId) { const p = DATA.find((x) => x.id === currentId); p && render(p); }
  });
  KY.loaderDone.then(() => {
    const m = location.hash.match(/^#projet-(.+)$/);
    if (m) setTimeout(() => open(m[1], false), 300);
  });
})();
