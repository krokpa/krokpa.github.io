/* ==========================================================================
   CORE — Lenis, loader, curseur, navigation, progression, utilitaires
   Dépend de : gsap, ScrollTrigger, Lenis (assets/vendor) et i18n.js
   ========================================================================== */
(function () {
  "use strict";

  const KY = (window.KY = window.KY || {});
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  KY.reduceMotion = reduceMotion;
  KY.fine = fine;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  KY.$ = $; KY.$$ = $$;

  if (!window.gsap) { console.warn("[KY] GSAP indisponible : mode statique."); $(".loader")?.remove(); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Défilement fluide ---------- */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.95 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  KY.lenis = lenis;
  KY.scrollTo = (target, opts = {}) => {
    if (lenis) lenis.scrollTo(target, Object.assign({ duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4), offset: -70 }, opts));
    else { const el = typeof target === "string" ? $(target) : target; el && el.scrollIntoView({ behavior: "auto" }); }
  };
  KY.lockScroll = () => { lenis && lenis.stop(); root.style.overflow = "hidden"; };
  KY.unlockScroll = () => { lenis && lenis.start(); root.style.overflow = ""; };

  /* ---------- Progression ---------- */
  const bar = $(".progress__bar");
  if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.2 } });

  /* ---------- Loader ---------- */
  KY.loaderDone = new Promise((resolve) => {
    const loader = $(".loader");
    if (!loader) { resolve(); return; }
    let seen = false;
    try { seen = sessionStorage.getItem("ky-intro") === "1"; } catch (e) { /* ignore */ }
    const finish = () => {
      loader.remove(); root.classList.remove("js-loading"); KY.unlockScroll();
      try { sessionStorage.setItem("ky-intro", "1"); } catch (e) { /* ignore */ }
      resolve();
    };
    KY.lockScroll(); root.classList.add("js-loading");
    if (reduceMotion) { finish(); return; }

    const logo = $(".loader__logo", loader), lines = $$(".loader__name .mask > span", loader), role = $(".loader__role", loader);
    const count = $(".loader__count", loader), barEl = $(".loader__bar", loader), curtain = $(".loader__curtain", loader), inner = $(".loader__inner", loader);
    const c = { v: 0 }, sp = seen ? 0.55 : 1;
    gsap.set(curtain, { yPercent: 101 });
    gsap.set(lines, { yPercent: 110 });
    gsap.set([logo, role], { opacity: 0, y: 20 });

    gsap.timeline({ onComplete: finish })
      .to(logo, { opacity: 1, y: 0, duration: 0.8 * sp, ease: "expo.out" }, 0.1)
      .to(lines, { yPercent: 0, duration: 1.1 * sp, ease: "expo.out", stagger: 0.12 * sp }, 0.25)
      .to(role, { opacity: 1, y: 0, duration: 0.8 * sp, ease: "power3.out" }, 0.7 * sp)
      .to(c, { v: 100, duration: 1.7 * sp, ease: "power2.inOut", onUpdate: () => { count.textContent = String(Math.round(c.v)).padStart(3, "0"); } }, 0)
      .to(barEl, { scaleX: 1, duration: 1.7 * sp, ease: "power2.inOut" }, 0)
      .to(inner, { yPercent: -14, opacity: 0, duration: 0.5 * sp, ease: "power3.in" }, 1.9 * sp)
      .fromTo(curtain, { yPercent: 101 }, { yPercent: 0, duration: 0.7 * sp, ease: "power4.inOut" }, 1.9 * sp)
      .to(loader, { yPercent: -101, duration: 0.9 * sp, ease: "power4.inOut" }, 2.35 * sp);
  });

  /* ---------- Boutons magnétiques ---------- */
  if (fine && !reduceMotion) {
    $$(".magnet").forEach((m) => {
      const xt = gsap.quickTo(m, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" }), yt = gsap.quickTo(m, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      m.addEventListener("pointermove", (e) => { const r = m.getBoundingClientRect(); xt((e.clientX - (r.left + r.width / 2)) * 0.3); yt((e.clientY - (r.top + r.height / 2)) * 0.3); });
      m.addEventListener("pointerleave", () => { xt(0); yt(0); });
    });
  }

  /* ---------- Menu mobile ---------- */
  const menu = $(".menu"), menuBtn = $(".menu-btn");
  if (menu && menuBtn) {
    const links = $$(".menu__link", menu);
    let open = false, tween = null;
    const setOpen = (state) => {
      if (state === open) return;
      open = state;
      menuBtn.setAttribute("aria-expanded", String(open));
      root.classList.toggle("menu-open", open);
      tween && tween.kill();
      if (open) {
        KY.lockScroll(); menu.style.visibility = "visible";
        tween = gsap.timeline()
          .to(menu, { clipPath: "inset(0 0 0% 0)", duration: reduceMotion ? 0 : 0.8, ease: "expo.inOut" })
          .fromTo(links, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: reduceMotion ? 0 : 0.7, ease: "expo.out", stagger: 0.05 }, 0.25)
          .fromTo(".menu__foot", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.6);
        links[0] && links[0].focus({ preventScroll: true });
      } else {
        KY.unlockScroll();
        tween = gsap.timeline({ onComplete: () => { menu.style.visibility = "hidden"; } }).to(menu, { clipPath: "inset(0 0 100% 0)", duration: reduceMotion ? 0 : 0.6, ease: "expo.inOut" });
      }
    };
    menuBtn.addEventListener("click", () => setOpen(!open));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    $$("a[href^='#']", menu).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const id = a.getAttribute("href"); setOpen(false); setTimeout(() => KY.scrollTo(id), reduceMotion ? 0 : 400); }));
    gsap.set(menu, { clipPath: "inset(0 0 100% 0)" });
  }

  /* ---------- Ancres internes ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a || a.closest(".menu") || a.closest("[data-project]")) return;
    const id = a.getAttribute("href");
    if (id.length < 2 || id.startsWith("#projet-")) return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    KY.scrollTo(id === "#accueil" ? 0 : target, id === "#accueil" ? {} : { offset: -60 });
  });

  /* ---------- Barre de navigation : état + lien actif ---------- */
  const nav = $(".nav");
  ScrollTrigger.create({ start: 40, end: "max", onUpdate: (s) => nav && nav.classList.toggle("is-scrolled", s.scroll() > 40) });
  const navLinks = $$(".nav__links a");
  navLinks.forEach((a) => {
    const target = $(a.getAttribute("href"));
    if (!target) return;
    ScrollTrigger.create({ trigger: target, start: "top 55%", end: "bottom 55%", onToggle: (s) => { if (s.isActive) navLinks.forEach((l) => l.classList.toggle("is-active", l === a)); } });
  });

  /* ---------- Horloge, année ---------- */
  const clocks = $$("[data-clock]");
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Abidjan" });
    const tick = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
    tick(); setInterval(tick, 20000);
  }
  $$("[data-year]").forEach((y) => (y.textContent = new Date().getFullYear()));

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
