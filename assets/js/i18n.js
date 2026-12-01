/* ==========================================================================
   I18N + THÈME — contenu FR / EN, bascule de langue, bascule nuit / jour
   Les textes statiques passent par data-i18n="clé" ; les listes sont rendues ici.
   Les projets sont dans data/projects.js (champ `t.fr` / `t.en`).
   ========================================================================== */
(function () {
  "use strict";
  const KY = (window.KY = window.KY || {});
  const root = document.documentElement;

  const DICT = {
    fr: {
      "meta.title": "Krokpa Yao Yves-Roland — Développeur Full Stack & Entrepreneur Tech",
      "meta.desc": "Krokpa Yao Yves-Roland, développeur Full Stack à Abidjan. Laravel, Flutter, APIs et plateformes SaaS : du besoin métier à la mise en production.",
      "skip": "Aller au contenu",
      "loader.role": "Développeur Full Stack",
      "n.home": "Accueil", "n.about": "À propos", "n.projects": "Projets", "n.skills": "Compétences", "n.exp": "Expérience", "n.process": "Processus", "n.contact": "Contact",
      "n.cv": "Télécharger mon CV", "n.menu": "Menu", "n.theme": "Changer de thème", "n.lang": "Changer de langue",
      "h.badge": "Disponible pour de nouveaux projets",
      "h.hello": "Bonjour, je suis",
      "h.role": "Développeur Full Stack & Entrepreneur Tech",
      "h.lead": "Je conçois et développe des solutions numériques innovantes avec PHP Laravel, Flutter et les technologies modernes, pour transformer vos idées en produits performants.",
      "h.cta1": "Découvrir mes projets", "h.cta2": "Me contacter",
      "a.eyebrow": "À propos",
      "a.title": "Une passion pour le code, une vision pour l'innovation",
      "a.p1": "Ingénieur en informatique, je suis lead développeur chez Locatys Sarl à Abidjan. J'y conçois des produits qui encaissent de l'argent réel : loyers, scolarités, abonnements, via Mobile Money et cartes.",
      "a.p2": "Ma mission : concevoir des solutions utiles, robustes et centrées sur l'utilisateur, de l'analyse du besoin à la mise en production, puis les faire évoluer dans le temps.",
      "v1.t": "Innovation", "v1.d": "continue",
      "v2.t": "Collaboration", "v2.d": "proactive",
      "v3.t": "Qualité", "v3.d": "sans compromis",
      "s1": "Années d'expérience", "s2": "Produits développés", "s3": "Web · Mobile · API",
      "s3.k": "3 surfaces",
      "p.eyebrow": "Mes projets",
      "p.title": "Des solutions concrètes pour des besoins réels",
      "p.lead": "Une sélection de mes réalisations, représentatives de mon expertise et de ma polyvalence. Cliquez sur un projet pour le détail : contexte, solution, stack et ma part exacte.",
      "p.hint": "Faites glisser ou utilisez les flèches",
      "p.case": "Voir l'étude de cas", "p.all": "Tous", "p.web": "Web", "p.mobile": "Mobile", "p.api": "API", "p.mobileTitle": "Application mobile", "p.count": "projets", "p.desktop": "Desktop",
      "p.prev": "Projet précédent", "p.next": "Projet suivant", "p.open": "Voir le projet", "p.close": "Fermer ✕",
      "k.eyebrow": "Mes compétences",
      "k.title": "Un large éventail de technologies",
      "k.more": "… et bien plus",
      "k.foot": "Chaque technologie listée est utilisée dans un projet réel de mes dépôts. Pas de pourcentage : une compétence se juge à ce qu'elle a permis de livrer.",
      "e.eyebrow": "Expérience",
      "e.title": "Un parcours construit sur des produits réels",
      "edu.title": "Formation",
      "pr.eyebrow": "Processus",
      "pr.title": "Une démarche d'ingénieur, pas un réflexe",
      "c.eyebrow": "Contactez-moi",
      "c.title": "Parlons de votre projet !",
      "c.text": "Je suis disponible pour discuter de vos idées, répondre à vos questions et vous accompagner dans la réalisation de vos projets.",
      "c.btn": "M'écrire maintenant",
      "c.mail": "E-mail", "c.phone": "Téléphone", "c.linkedin": "LinkedIn", "c.place": "Localisation", "c.placev": "Angré, Abidjan",
      "f.tag": "Développer aujourd'hui, innover demain.",
      "f.rights": "Tous droits réservés.",
      "f.top": "Haut de page",
    },
    en: {
      "meta.title": "Krokpa Yao Yves-Roland — Full Stack Developer & Tech Entrepreneur",
      "meta.desc": "Krokpa Yao Yves-Roland, Full Stack developer in Abidjan. Laravel, Flutter, APIs and SaaS platforms: from business need to production.",
      "skip": "Skip to content",
      "loader.role": "Full Stack Developer",
      "n.home": "Home", "n.about": "About", "n.projects": "Projects", "n.skills": "Skills", "n.exp": "Experience", "n.process": "Process", "n.contact": "Contact",
      "n.cv": "Download my CV", "n.menu": "Menu", "n.theme": "Toggle theme", "n.lang": "Switch language",
      "h.badge": "Available for new projects",
      "h.hello": "Hi, I'm",
      "h.role": "Full Stack Developer & Tech Entrepreneur",
      "h.lead": "I design and build innovative digital solutions with PHP Laravel, Flutter and modern technologies, turning your ideas into high-performing products.",
      "h.cta1": "Explore my projects", "h.cta2": "Contact me",
      "a.eyebrow": "About",
      "a.title": "A passion for code, a vision for innovation",
      "a.p1": "I'm a software engineer and lead developer at Locatys Sarl in Abidjan. I build products that handle real money: rent, school fees and subscriptions, through Mobile Money and cards.",
      "a.p2": "My mission: design useful, robust, user-centred solutions, from understanding the need to going live, then keep evolving them over time.",
      "v1.t": "Continuous", "v1.d": "innovation",
      "v2.t": "Proactive", "v2.d": "collaboration",
      "v3.t": "Uncompromising", "v3.d": "quality",
      "s1": "Years of experience", "s2": "Products built", "s3": "Web · Mobile · API",
      "s3.k": "3 surfaces",
      "p.eyebrow": "My projects",
      "p.title": "Concrete solutions for real needs",
      "p.lead": "A selection of my work, representative of my expertise and versatility. Click a project for details: context, solution, stack and my exact part.",
      "p.hint": "Drag or use the arrows",
      "p.case": "View case study", "p.all": "All", "p.web": "Web", "p.mobile": "Mobile", "p.api": "API", "p.mobileTitle": "Mobile app", "p.count": "projects", "p.desktop": "Desktop",
      "p.prev": "Previous project", "p.next": "Next project", "p.open": "View project", "p.close": "Close ✕",
      "k.eyebrow": "My skills",
      "k.title": "A broad range of technologies",
      "k.more": "… and much more",
      "k.foot": "Every technology listed is used in a real project in my repositories. No percentages: a skill is judged by what it helped ship.",
      "e.eyebrow": "Experience",
      "e.title": "A career built on real products",
      "edu.title": "Education",
      "pr.eyebrow": "Process",
      "pr.title": "An engineer's method, not a reflex",
      "c.eyebrow": "Get in touch",
      "c.title": "Let's talk about your project!",
      "c.text": "I'm available to discuss your ideas, answer your questions and support you in bringing your projects to life.",
      "c.btn": "Email me now",
      "c.mail": "Email", "c.phone": "Phone", "c.linkedin": "LinkedIn", "c.place": "Location", "c.placev": "Angré, Abidjan",
      "f.tag": "Build today, innovate tomorrow.",
      "f.rights": "All rights reserved.",
      "f.top": "Back to top",
    },
  };

  const LISTS = {
    fr: {
      experience: [
        { date: "2019 — Aujourd'hui", role: "Lead développeur", org: "Locatys Sarl · Angré, Abidjan", items: [
          "Conception et évolution de la plateforme Locatys : collecte et paiement de loyers, reversements, comptabilité, relevés.",
          "Intégration de moyens de paiement (MTN MoMo, Orange, Wave, carte) avec callbacks asynchrones et réconciliation.",
          "Développement des applications mobiles Flutter et des APIs qui les alimentent.",
          "Conception de Scolarys, plateforme de gestion scolaire multi-établissements.",
          "Qualité du code, revues, intégration continue, sécurité, déploiement et support.",
        ] },
        { date: "2018 — 2019", role: "Stagiaire développeur", org: "Ministère de la Défense · Plateau, Abidjan", items: [
          "Application de suivi budgétaire pour la SDSI/DTSI.",
          "Application de gestion du parc automobile.",
        ] },
      ],
      education: [
        { t: "Master Informatique — Systèmes et Génie Logiciel", s: "ITES, Abidjan · 2016 – 2017" },
        { t: "BTS Informatique, développeur d'applications", s: "Groupe IHEM/SO · 2014 – 2015 · mention Assez bien" },
        { t: "Baccalauréat série D", s: "Lycée Moderne 1 Abobo · 2011 – 2012" },
      ],
      process: [
        ["Comprendre le besoin", "Ateliers, rôles, règles de gestion, cas limites. On écrit ce que le produit doit faire avant de coder comment."],
        ["Analyser & concevoir", "Modèle de données, flux d'argent, parcours, maquettes. Les risques sont nommés tôt."],
        ["Architecturer", "Monolithe modulaire ou services, multi-tenant, files de tâches, contrats d'API versionnés. Des choix justifiés et documentés."],
        ["Développer", "Logique métier isolée dans des services, interfaces web et mobiles construites sur la même API, revues de code."],
        ["Tester", "Tests automatisés sur les règles critiques : calculs, paiements, isolation des données. Puis recette sur de vrais appareils."],
        ["Déployer", "Intégration continue, migrations maîtrisées, secrets hors du code, supervision des files et des tâches planifiées."],
        ["Maintenir & faire évoluer", "Corrections, sécurité, nouvelles fonctions, versions d'application mobile. Le produit vit avec ses utilisateurs."],
      ],
      cats: [
        ["Backend", ["PHP 8", "Laravel 10 → 13", "Livewire", "Sanctum", "Node.js", "NestJS", "Fastify", "TypeScript", "Files d'attente", "WebSockets"]],
        ["Frontend", ["Blade", "React", "Next.js", "Tailwind CSS", "Bootstrap", "HTML / CSS / JS", "MapLibre", "Chart.js"]],
        ["Mobile", ["Flutter", "Dart", "Riverpod", "go_router", "Bloc", "Dio", "Hive / Drift (hors ligne)", "Firebase Messaging", "Flutter Desktop"]],
        ["Données & architecture", ["MySQL / MariaDB", "PostgreSQL + PostGIS", "Redis", "Prisma", "Drizzle", "API REST versionnée", "Multi-tenant", "Webhooks signés", "ADR"]],
        ["DevOps", ["Docker", "GitHub Actions", "Supervisor", "Linux (VPS)", "Railway · Vercel", "PHPUnit · Pest", "Larastan"]],
        ["Intégrations", ["MTN MoMo", "Orange Money", "Wave", "Cartes bancaires", "SMS", "WhatsApp (API)", "Push FCM", "PDF / Excel", "OpenAPI"]],
      ],
    },
    en: {
      experience: [
        { date: "2019 — Present", role: "Lead Developer", org: "Locatys Sarl · Angré, Abidjan", items: [
          "Design and evolution of the Locatys platform: rent collection and payment, payouts, accounting, statements.",
          "Payment integrations (MTN MoMo, Orange, Wave, cards) with asynchronous callbacks and reconciliation.",
          "Flutter mobile apps and the APIs that power them.",
          "Design of Scolarys, a multi-school management platform.",
          "Code quality, reviews, continuous integration, security, deployment and support.",
        ] },
        { date: "2018 — 2019", role: "Developer Intern", org: "Ministry of Defence · Plateau, Abidjan", items: [
          "Budget-tracking application for the SDSI/DTSI.",
          "Vehicle fleet management application.",
        ] },
      ],
      education: [
        { t: "Master's in Computer Science — Systems & Software Engineering", s: "ITES, Abidjan · 2016 – 2017" },
        { t: "BTS in Computer Science, application developer", s: "Groupe IHEM/SO · 2014 – 2015 · Honours" },
        { t: "Baccalauréat, series D (sciences)", s: "Lycée Moderne 1 Abobo · 2011 – 2012" },
      ],
      process: [
        ["Understand the need", "Workshops, roles, business rules, edge cases. We write what the product must do before coding how."],
        ["Analyse & design", "Data model, money flows, user journeys, mock-ups. Risks are named early."],
        ["Architect", "Modular monolith or services, multi-tenancy, job queues, versioned API contracts. Justified, documented choices."],
        ["Build", "Business logic isolated in services, web and mobile interfaces built on the same API, code reviews."],
        ["Test", "Automated tests on critical rules: calculations, payments, data isolation. Then acceptance on real devices."],
        ["Deploy", "Continuous integration, controlled migrations, secrets kept out of code, queue and scheduler monitoring."],
        ["Maintain & evolve", "Fixes, security, new features, mobile app releases. The product lives on with its users."],
      ],
      cats: [
        ["Backend", ["PHP 8", "Laravel 10 → 13", "Livewire", "Sanctum", "Node.js", "NestJS", "Fastify", "TypeScript", "Queues & jobs", "WebSockets"]],
        ["Frontend", ["Blade", "React", "Next.js", "Tailwind CSS", "Bootstrap", "HTML / CSS / JS", "MapLibre", "Chart.js"]],
        ["Mobile", ["Flutter", "Dart", "Riverpod", "go_router", "Bloc", "Dio", "Hive / Drift (offline)", "Firebase Messaging", "Flutter Desktop"]],
        ["Data & architecture", ["MySQL / MariaDB", "PostgreSQL + PostGIS", "Redis", "Prisma", "Drizzle", "Versioned REST API", "Multi-tenant", "Signed webhooks", "ADR"]],
        ["DevOps", ["Docker", "GitHub Actions", "Supervisor", "Linux (VPS)", "Railway · Vercel", "PHPUnit · Pest", "Larastan"]],
        ["Integrations", ["MTN MoMo", "Orange Money", "Wave", "Bank cards", "SMS", "WhatsApp (API)", "FCM push", "PDF / Excel", "OpenAPI"]],
      ],
    },
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  let lang = "fr";
  try { lang = localStorage.getItem("ky-lang") || ""; } catch (e) { /* ignore */ }
  if (lang !== "fr" && lang !== "en") lang = (navigator.language || "fr").toLowerCase().startsWith("en") ? "en" : "fr";

  KY.lang = () => lang;
  KY.t = (k) => (DICT[lang] && DICT[lang][k]) || DICT.fr[k] || k;
  KY.list = (k) => LISTS[lang][k];

  function renderLists() {
    const L = LISTS[lang];
    const tl = $("#timeline-items");
    if (tl) tl.innerHTML = L.experience.map((e) => `
      <article class="t-item">
        <p class="t-item__date">${esc(e.date)}</p><h3>${esc(e.role)}</h3><p class="t-item__org">${esc(e.org)}</p>
        <ul>${e.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`).join("");
    const ed = $("#edu-items");
    if (ed) ed.innerHTML = L.education.map((e) => `<div class="edu__item"><b>${esc(e.t)}</b><span>${esc(e.s)}</span></div>`).join("");
    const pr = $("#process-items");
    if (pr) pr.innerHTML = L.process.map((s, i) => `<article class="step"><span class="step__n">${pad(i + 1)}</span><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></article>`).join("");
    const ct = $("#cats");
    if (ct) ct.innerHTML = L.cats.map((c) => `<div class="cat"><h3>${esc(c[0])}</h3><ul>${c[1].map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
  }

  function apply(animate) {
    root.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = KY.t(el.dataset.i18n); });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => { const [a, k] = pair.split(":"); el.setAttribute(a.trim(), KY.t(k.trim())); });
    });
    document.title = KY.t("meta.title");
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", KY.t("meta.desc"));
    $$(".lang-btn").forEach((b) => { b.innerHTML = lang === "fr" ? "<b>FR</b> / EN" : "FR / <b>EN</b>"; });
    renderLists();
    document.dispatchEvent(new CustomEvent("ky:lang", { detail: { lang, animate } }));
  }

  KY.setLang = (l) => {
    lang = l;
    try { localStorage.setItem("ky-lang", lang); } catch (e) { /* ignore */ }
    apply(true);
  };

  /* ---------- Thème ---------- */
  let theme = "dark";
  try { theme = localStorage.getItem("ky-theme") || ""; } catch (e) { /* ignore */ }
  if (theme !== "dark" && theme !== "light") theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const setTheme = (t) => {
    theme = t;
    root.setAttribute("data-theme", t);
    const m = $('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#050b1f" : "#f3f6ff");
    $$(".theme-btn").forEach((b) => b.setAttribute("aria-pressed", String(t === "light")));
  };
  setTheme(theme);

  KY.toggleTheme = (ev) => {
    const next = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("ky-theme", next); } catch (e) { /* ignore */ }
    if (ev && document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.style.setProperty("--tx", ev.clientX + "px");
      root.style.setProperty("--ty", ev.clientY + "px");
      document.startViewTransition(() => setTheme(next));
    } else setTheme(next);
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest(".theme-btn")) KY.toggleTheme(e);
    if (e.target.closest(".lang-btn")) KY.setLang(lang === "fr" ? "en" : "fr");
  });

  apply(false);
})();
