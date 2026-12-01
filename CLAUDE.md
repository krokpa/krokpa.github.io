# CLAUDE.md — Portfolio de Krokpa Yao Yves-Roland

Site statique (GitHub Pages, `krokpa.github.io`). **Aucun build** : HTML + CSS + JS vanilla, GSAP / ScrollTrigger / Lenis embarqués dans `assets/vendor/`.
Maquette de référence fournie par l'utilisateur : `Portfolio développeur Full Stack moderne.png` (racine). **Ne pas s'en éloigner** : thème bleu nuit + orange, hero avec portrait, section projets en « vitrine » (index + scène), tuiles de technologies, bandeau de contact.

## Direction artistique
- Deux thèmes via `data-theme="dark|light"` sur `<html>` (tokens dans `assets/css/base.css`). Nuit par défaut (ou préférence système), choix mémorisé (`localStorage ky-theme`), appliqué avant le premier rendu par un script inline dans `<head>`. Bascule avec cercle révélateur (View Transitions si disponibles).
- Couleurs : fond `#050b1f` / `#f3f6ff`, orange `#ff7a1a → #ff5200`, bleu `#3b86ff`. Typo : Poppins (titres), Inter (texte).
- Animations (GSAP, `transform` + `opacity`) : loader avec rideau orange, hero (lignes masquées, tracé SVG, cartes en verre flottantes, parallaxe souris), compteurs, scène projet (entrée du navigateur/téléphones, parallaxe souris, rotation auto), tuiles avec lueur suivant la souris, fil de l'expérience, tiroir projet, boutons magnétiques.
- Pas de curseur personnalisé (retiré à la demande de l'utilisateur).

## Langues (FR / EN)
- Textes statiques : attribut `data-i18n="clé"` (ou `data-i18n-attr="aria-label:clé"`). Dictionnaire et listes (expérience, formation, processus, compétences) dans `assets/js/i18n.js`.
- Projets : `assets/js/data/projects.js`, textes dans `t.fr` et `t.en`. **Toute modification de contenu se fait dans les deux langues.**
- Langue : `localStorage ky-lang`, sinon langue du navigateur. `document.title`, meta description et `<html lang>` suivent. L'événement `ky:lang` re-rend les cartes projets et le tiroir ouvert.

## Architecture
```
index.html                  page unique (#accueil #apropos #projets #competences #experience #processus #contact)
assets/css/base.css         tokens des deux thèmes, reset, typo
assets/css/components.css   loader, navigation, menu mobile, boutons, bascules thème/langue
assets/css/sections.css     hero, à propos, carrousel, tiroir, compétences, expérience, processus, contact, footer
assets/js/i18n.js           dictionnaires FR/EN, rendu des listes, bascule langue + thème
assets/js/core.js           Lenis, loader, menu, navigation active, progression → window.KY
assets/js/sections.js       animations par section (ScrollTrigger)
assets/js/projects.js       vitrine projets (index numéroté + scène navigateur/téléphones animée, rotation auto, parallaxe, filtres), tiroir détail, lightbox, lien profond #projet-<id>
assets/js/data/projects.js  CONTENU bilingue des projets
assets/img/tech/*.svg       icônes simple-icons (v11.14.0), colorées par CSS mask (--i, --c)
assets/img/portfolio/*      captures des projets (voir « Captures » ci-dessous)
assets/img/logo.svg         logo « K » (aussi favicon)
assets/cv/                  CV PDF
```
Ordre des scripts : vendor → data/projects → i18n → core → sections → projects.
Les chemins d'icônes dans `--i:url(/assets/img/tech/…)` sont **absolus depuis la racine** (un `url()` dans une custom property se résout par rapport à la feuille de style).

## Captures
- Mondepot, Scolarys, LocationVente : captures réelles des applications lancées en local sur des **bases de démonstration** (données fictives). Mondepot : base séparée `mondepot_demo` créée pour l'occasion (comptes du seeder de démo), jamais la base réelle.
- TransPro : section « Fonctionnalités » de la landing (la page contient des chiffres marketing non vérifiés : ne pas les afficher). Fixeo : maquettes du guide de style (personnes fictives).
- Captures mobiles (champ `mobile` des projets, affichées en cadres de téléphone dans le tiroir) : Fixeo (appli Flutter sur émulateur Android + API locale, base `fixeo_demo`) et TransPro (appli Flutter sur une **copie** du dépôt repointée vers l'API locale, car l'original vise l'API de production ; comptes de démo, données fictives). Scolarys mobile n'a qu'un écran « Coming soon » : non capturé.
- Filtres Tous / Web / Mobile / API : champ `platforms` de chaque projet dans `projects.js`.
- Perse Ivoire : captures du site (copie isolée du projet, base SQLite de démonstration créée pour l'occasion ; la base MySQL réelle n'est jamais utilisée). Site réalisé pour un client : le dire, ne reprendre aucun chiffre de l'entreprise.
- KOLOS, Bulbe, Locatys : captures plus anciennes de l'ancien portfolio.
- Le guide de style Fixeo est servi sans en-tête UTF-8 : le recharger via `fetch` + `TextDecoder` pour éviter les accents cassés.

## Règles de contenu
- **Aucune statistique inventée, aucune URL non vérifiée.** Tout vient des dépôts réels. Stats affichées : 7+ ans (Locatys depuis 2019), 10+ produits développés, 3 surfaces (web, mobile, API).
- Technologies affichées = technologies relevées dans `composer.json` / `package.json` / `pubspec.yaml` / code.
- Locatys et Scolarys sont des **travaux d'équipe** (Locatys Sarl) : toujours le dire. Les projets 2026 sont développés avec Claude Code : mention présente dans « Ma contribution ».
- Ne jamais publier de secrets, `.env`, identifiants de test, clés.
- Le portrait `assets/img/pro.png` est recadré (hauteur 112 %) pour masquer le filigrane de génération en bas à droite.

## Accessibilité / perf
- `prefers-reduced-motion` : Lenis, loader et scrub désactivés ; contenu visible.
- Piège de focus dans le tiroir, `Esc` ferme tout.
- Images en `loading="lazy"` (sauf le portrait du hero). Scripts sans CDN.

## Test local
```
python -m http.server 8100      # puis http://localhost:8100
```
Si le navigateur sert d'anciens fichiers, servir avec `Cache-Control: no-store`.
Le formulaire PHP du template d'origine a été retiré (GitHub Pages ne gère pas PHP) : contact par `mailto:`.
