/* ==========================================================================
   SECTIONS — animations par section
   ========================================================================== */
(function () {
  "use strict";
  const KY = window.KY;
  if (!KY || !window.gsap) return;
  const { $, $$, reduceMotion, fine } = KY;

  const init = () => {
    /* ---------- Hero ---------- */
    const intro = () => {
      if (reduceMotion) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".badge", { opacity: 0, y: 20, duration: 0.9 })
        .from(".hero__title .mask > *", { yPercent: 115, duration: 1.3, stagger: 0.12 }, 0.1)
        .from(".hero__role", { opacity: 0, y: 24, duration: 1 }, 0.45)
        .from(".hero__lead", { opacity: 0, y: 24, duration: 1 }, 0.55)
        .from(".hero__cta > *", { opacity: 0, y: 28, duration: 0.9, stagger: 0.1 }, 0.65)
        .from(".hero .tech-ico", { opacity: 0, y: 30, scale: 0.6, duration: 0.8, stagger: 0.07, ease: "back.out(2)" }, 0.8)
        .from(".hero__portrait", { opacity: 0, scale: 0.92, y: 40, duration: 1.6 }, 0.2)
        .from(".glass", { opacity: 0, scale: 0.6, duration: 1, stagger: 0.15, ease: "back.out(1.6)" }, 0.7)
        .from(".glass--chart i", { scaleY: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 1.1)
        .from(".nav", { yPercent: -100, duration: 0.9 }, 0.3);
      const sw = $(".hero__swoosh path");
      if (sw) { const len = sw.getTotalLength(); gsap.fromTo(sw, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.2, ease: "power3.inOut", delay: 0.4 }); }
    };
    KY.loaderDone.then(intro);

    // Parallaxe souris
    if (fine && !reduceMotion) {
      const setters = $$("[data-depth]").map((l) => ({ x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3" }), y: gsap.quickTo(l, "y", { duration: 1.2, ease: "power3" }), d: parseFloat(l.dataset.depth) }));
      $(".hero")?.addEventListener("pointermove", (e) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        setters.forEach((s) => { s.x(nx * s.d * 40); s.y(ny * s.d * 30); });
      });
    }
    if (!reduceMotion) {
      gsap.to(".hero__text", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero__visual", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }

    /* ---------- Révélations génériques ---------- */
    if (!reduceMotion) {
      $$("[data-reveal]").forEach((el) => gsap.from(el, { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
      $$(".eyebrow").forEach((el) => gsap.from(el, { opacity: 0, x: -24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      $$(".h-section").forEach((el) => gsap.from(el, { opacity: 0, y: 40, duration: 1.1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));

      gsap.from(".about__text p, .value", { opacity: 0, y: 30, stagger: 0.08, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".about__text", start: "top 80%", once: true } });
      gsap.from(".stat", { opacity: 0, x: 30, stagger: 0.12, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".stats", start: "top 85%", once: true } });
      gsap.from(".about__photo img", { scale: 1.25, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: ".about__photo", start: "top 85%", once: true } });

      // Compteurs
      $$("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count), suf = el.dataset.suffix || "", o = { v: 0 };
        el.textContent = "0" + suf;
        gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = Math.round(o.v) + suf; } });
      });

      // Vitrine projets
      gsap.from(".ps__head > *, .ps__list", { opacity: 0, y: 50, stagger: 0.12, duration: 1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".ps__head", start: "top 85%", once: true } });

      // Tuiles de compétences
      gsap.from(".tile", { opacity: 0, y: 50, scale: 0.85, stagger: 0.06, duration: 0.9, ease: "back.out(1.6)", clearProps: "transform,opacity", scrollTrigger: { trigger: ".tiles", start: "top 88%", once: true } });
      gsap.from(".cat", { opacity: 0, y: 30, stagger: 0.08, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".cats", start: "top 90%", once: true } });

      // Processus
      gsap.from(".step", { opacity: 0, y: 60, rotate: 2, stagger: 0.08, duration: 1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".process__track", start: "top 88%", once: true } });

      // Formation
      gsap.from(".edu__item", { opacity: 0, x: 30, stagger: 0.12, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".edu", start: "top 88%", once: true } });

      // Contact
      gsap.from(".cline", { opacity: 0, y: 30, stagger: 0.08, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".contact__lines", start: "top 92%", once: true } });
    }

    // Lueur qui suit la souris sur les tuiles
    $$(".tile").forEach((t) => t.addEventListener("pointermove", (e) => { const r = t.getBoundingClientRect(); t.style.setProperty("--mx", e.clientX - r.left + "px"); t.style.setProperty("--my", e.clientY - r.top + "px"); }));

    /* ---------- Fil de l'expérience ---------- */
    const wireTimeline = () => {
      const fill = $(".timeline__fill");
      if (!fill) return;
      ScrollTrigger.getAll().filter((s) => s.vars.id === "ky-tl" || (s.vars.id && String(s.vars.id).startsWith("ky-ti"))).forEach((s) => s.kill());
      ScrollTrigger.create({ id: "ky-tl", trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.4, onUpdate: (s) => { fill.style.transform = `scaleY(${reduceMotion ? 1 : s.progress})`; } });
      $$(".t-item").forEach((it, i) => { ScrollTrigger.create({ id: "ky-ti" + i, trigger: it, start: "top 70%", onEnter: () => it.classList.add("is-on"), onLeaveBack: () => it.classList.remove("is-on") }); if (reduceMotion) it.classList.add("is-on"); });
      if (reduceMotion) fill.style.transform = "scaleY(1)";
    };
    wireTimeline();
    document.addEventListener("ky:lang", () => { wireTimeline(); ScrollTrigger.refresh(); });

    ScrollTrigger.refresh();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
