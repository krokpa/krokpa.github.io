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

  /* ---------- Carrousel ---------- */
  const track = $("#project-list");
  const bar = $(".carousel__bar i");
  const prev = $(".arrow--prev");
  const next = $(".arrow--next");

  const filtersEl = $("#pfilters");
  let filter = "all";
  const FILTERS = ["all", "web", "mobile", "api"];
  const shown = () => DATA.filter((p) => filter === "all" || (p.platforms || []).includes(filter));

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = FILTERS.map((f) => {
      const n = DATA.filter((p) => f === "all" || (p.platforms || []).includes(f)).length;
      return `<button type="button" role="tab" class="pfilter${f === filter ? " is-on" : ""}" data-filter="${f}" aria-selected="${f === filter}">${esc(KY.t("p." + f))}<b>${n}</b></button>`;
    }).join("");
  }

  function renderCards(animate) {
    const list = shown();
    track.innerHTML = list.map((p, i) => {
      const t = tx(p);
      const badges = (p.platforms || []).filter((x) => x !== "desktop").map((x) => `<span class="pbadge pbadge--${x}">${esc(KY.t("p." + x))}</span>`).join("");
      const phone = p.mobile && p.mobile.length ? `<div class="pcard__phone"><img src="${esc(p.mobile[0])}" alt="" loading="lazy" decoding="async" draggable="false"></div>` : "";
      return `<a class="pcard" href="#projet-${esc(p.id)}" data-project="${esc(p.id)}" draggable="false" aria-label="${esc(KY.t("p.open"))} : ${esc(p.name)}">
        <div class="pcard__img"><img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async" draggable="false">${phone}<span class="pcard__n">${String(i + 1).padStart(2, "0")}</span><div class="pbadges">${badges}</div></div>
        <div class="pcard__body"><h3>${esc(p.name)}</h3><p>${esc(t.tagline)}</p>
        <div class="chips">${p.tags.slice(0, 3).map((g) => `<span class="chip">${esc(g)}</span>`).join("")}</div></div>
      </a>`;
    }).join("");
    renderFilters();
    track.scrollLeft = 0;
    update();
    if (animate && !reduceMotion) gsap.from(track.children, { opacity: 0, y: 40, scale: 0.96, duration: 0.7, ease: "power3.out", stagger: 0.07, clearProps: "all" });
  }

  filtersEl && filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b || b.dataset.filter === filter) return;
    filter = b.dataset.filter;
    renderCards(true);
  });

  function update() {
    const max = track.scrollWidth - track.clientWidth;
    const ratio = Math.max(track.clientWidth / Math.max(track.scrollWidth, 1), 0.12);
    const pos = max > 0 ? track.scrollLeft / max : 0;
    if (bar) { bar.style.width = ratio * 100 + "%"; bar.style.transform = `translateX(${pos * (100 / ratio - 100)}%)`; }
    if (prev) prev.disabled = track.scrollLeft < 8;
    if (next) next.disabled = track.scrollLeft > max - 8;
  }
  const step = () => Math.min(track.clientWidth * 0.8, 640);
  prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
  next && next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  // Glisser-déposer (souris) sans casser le clic
  let down = false, startX = 0, startL = 0, moved = false;
  track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; startX = e.clientX; startL = track.scrollLeft; });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) { moved = true; track.classList.add("is-drag"); }
    if (moved) track.scrollLeft = startL - dx;
  });
  window.addEventListener("pointerup", () => { if (!down) return; down = false; setTimeout(() => track.classList.remove("is-drag"), 0); });
  track.addEventListener("click", (e) => {
    const a = e.target.closest("[data-project]");
    if (!a) return;
    e.preventDefault();
    if (moved) { moved = false; return; }
    open(a.dataset.project);
  });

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
    renderCards(false);
    if (isOpen && currentId) { const p = DATA.find((x) => x.id === currentId); p && render(p); }
  });
  renderCards(false);

  KY.loaderDone.then(() => {
    const m = location.hash.match(/^#projet-(.+)$/);
    if (m) setTimeout(() => open(m[1], false), 300);
  });
})();
