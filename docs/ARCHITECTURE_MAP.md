# Portfolio Architecture & Implementation Map

> **Maintenance Rule:** Keep this document updated whenever sections, assets, styles, or scripts are added, removed, or modified.

**Last Updated:** 2026-12-14  
**Hosting:** GitHub Pages (Static HTML/CSS/JS — no backend, no build step)  
**Entry Point:** `index.html`

---

## 1. Directory Structure

```text
/
├── index.html                          # Main GitHub Pages entry point
├── favicon.png                         # Site favicon
├── src/
│   ├── styles/
│   │   └── app.css                     # Flat modern design system, light/dark CSS tokens, marquee, spotlight & dialog styles
│   └── scripts/
│       └── app.js                      # Theme toggle, GSAP, tsParticles, cursor glow, magnetic/tilt, cmdk, toasts & form
├── assets/
│   ├── files/
│   │   ├── JexterResume.docx           # Downloadable resume
│   │   └── Linkedin-Profile.pdf        # Downloadable LinkedIn profile PDF
│   └── images/
│       ├── gifs/
│       │   ├── 404.gif                 # Light-mode hero animated backdrop
│       │   ├── 404white.gif            # Dark-mode hero animated backdrop
│       │   └── error.gif               # Mid-page kinetic divider banner backdrop
│       ├── media/
│       │   ├── maps.png                # Location map preview image
│       │   └── video_thumb.png         # Developer journey video thumbnail
│       ├── profile/
│       │   └── jex.jpg                 # Profile portrait
│       ├── projects/
│       │   ├── project_aquafumes.png   # AquaFumes Inventory System screenshot
│       │   ├── project_bai.jpg         # bAI Generative AI Studio showcase
│       │   ├── project_construction.png# Archived Construction Management screenshot
│       │   ├── project_leantech.png    # Archived Leantech screenshot
│       │   └── project_minilms.jpg     # Mini LMS Research Platform showcase
│       └── techs/                      # 17 technology stack icons (PNG/SVG)
├── docs/
│   ├── ARCHITECTURE_MAP.md             # This living project map
│   └── tools-documentation.md          # Frontend animation & UI library reference
└── legacy/                             # Archived Untree.co template files & unused assets (not loaded)
```

---

## 2. Page Sections & Implemented Features (`index.html`)

| Order | Section | Anchor ID | Key Elements & Functionality |
|---|---|---|---|
| 0 | Header / Nav | — | Sticky flat navbar, brand link, 6 section links, active-section highlight, `Ctrl K` Quick Menu (`#cmd-open`), `#change-theme` toggle, `#mobile-menu-toggle` drawer |
| 1 | Hero | `#home` | Theme-aware `404white.gif` / `404.gif` backdrop + `#tsparticles-hero` interactive particles (hover grab + click push), magnetic CTA buttons, Resume & LinkedIn downloads, `jex.jpg` tilt profile card |
| 2 | Skill Set | `#techs` | 17 tech cards (`assets/images/techs/*`); infinite CSS marquee (`All`) + category filter pills (`Frontend`, `Backend & DB`, `Mobile & Cloud`); hover/focus updates `#change-techs` |
| 3 | Services | `#services` | 6 `.spotlight-card.js-tilt-card` service cards with mouse-tracking radial spotlight & 3D tilt |
| 3.5 | Kinetic Banner | — | Mid-page highlights & quick-actions hub reusing `assets/images/gifs/error.gif` (`Explore Projects`, `Read My Story`, `Resume`, and 4 highlight cards) |
| 4 | About Me | `#about` | 3-part bio, GitHub/GitLab links, `#open-journey-video` trigger opening Vimeo `342333493` in `#media-dialog` |
| 5 | Projects | `#projects` | 3 `.spotlight-card.js-tilt-card` project cards: AquaFumes Inventory System (gallery modal), Mini LMS (student research platform), and bAI (`https://baistudio.vercel.app`) |
| 6 | Contact & Location | `#contacts` | `#contact-form` (validates subject/message, opens encoded Gmail compose URL) + `#copy-email` button + Santiago City map card |
| 7 | Footer | — | About blurb, navigation links, social links (Facebook, WhatsApp, LinkedIn, Gmail, GitHub), dynamic `#current-year`, back-to-top |

---

## 3. Frontend Functionality & Libraries (`src/scripts/app.js` & `src/styles/app.css`)

- **Zero-Lag Scrolling:** Uses native browser wheel scrolling (`html { scroll-behavior: auto; }`) with no wheel-hijacking manager, eliminating input delay. Anchor links scroll smoothly via `window.scrollTo`.
- **Light / Dark Mode:**
  - Stored in `localStorage` under key `prefferedtheme` (`"light"` or `"dark"`, default dark).
  - Inline `<script>` in `index.html` `<head>` applies `data-theme="light"` before first paint.
  - Swaps hero GIF (`404white.gif` ↔ `404.gif`), CSS tokens, Lucide icon, and `tsParticles` palette.
- **Animations & Interactive UI (from `docs/tools-documentation.md` via CDN):**
  - **GSAP 3.12.5 + ScrollTrigger:** Hero stagger, fast section/grid reveals (`start: 'top 92%'`), `#scroll-progress` bar, continuous scroll-scrubbed curved linear-gradient SVG ribbons (`.js-bg-curve-1`, `.js-bg-curve-2`), `gsap.quickTo` cursor spotlight (`#cursor-glow`), magnetic buttons (`.js-magnetic`), and 3D card tilt (`.js-tilt-card`).
  - **Three.js 0.147.0 (`#three-scroll-canvas`):** Fixed WebGL 3D background (at `z-index: 1` behind `.container` at `z-index: 3`) featuring:
    - **3×3×3 Rubik's Cube** (right side): 27 cubies, 10 deterministic scramble moves that solve as you scroll down and unscramble as you scroll up.
    - **3D Monkey Clinging to a Left-Side Jungle Vine (*Baging*)** (left side, desktop `>= 720px`): Joint-pivot 3D monkey (zero-dislocation shoulder/elbow/hip/knee spheres, face mask, nostrils, S-curved `TubeGeometry` tail) clinging onto an organic wavy green 3D vine with scrolling leaves (no top circle loop). When idle for 5 seconds, it looks at the viewer, looks left, looks right, and scratches its head in a repeating cycle.
    - **95 Geometric Nodes**: Adapts dynamically to Light/Dark mode.
  - **Frosted Glass Cards (`--glass-bg` + `backdrop-filter: blur(12px)`):** All cards (`.hero-profile-card`, `.tech-card`, `.spotlight-card`, `.about-card`, `.contact-panel`, `.location-panel`, `.kinetic-stat-card`, `.site-footer`) use translucent glass blur so the 3D background and curved linear gradients show underneath.
  - **tsParticles Slim v3:** Interactive hero particle network (`grab` on hover, `push` on click; disabled on mobile `< 720px` and `prefers-reduced-motion`).
  - **Lucide 0.469.0:** Flat SVG icons rendered via `lucide.createIcons()`.
  - **Command Palette (`#cmd-dialog`):** `Ctrl+K` / `Cmd+K` quick search & navigation/theme/copy-email/resume actions.
  - **Toast Stack (`#toast-stack`):** Non-blocking feedback on theme toggle, email copy, and form submit.
- **Accessibility & Motion Safety:**
  - Respects `prefers-reduced-motion: reduce` in both CSS and JS.
  - Native `<dialog>` modals with Escape key, close button, and backdrop-click dismissal.

---

## 4. Changelog

| Date | Summary of Changes |
|---|---|
| 2026-12-14 | Fixed 3D monkey limb dislocation using exact joint-pivot kinematics, added face mask/nostrils/S-curved tail, removed the top circle loop on the vine, added look-at-us → look-left → look-right → scratch-head 5s idle sequence, and added sharp-edged `.btn-rhombus` buttons on key CTAs. |
| 2026-12-14 | Upgraded the 3D monkey with 2-segment articulated arms & legs clinging onto an organic 3D jungle vine (*baging*) with leaves and branch loop; added continuous random idle movements (breathing, glancing, swaying) plus the 5-second head-scratch cycle. |
| 2026-12-14 | Upgraded the 3D background character to a 3D monkey pulling a left-side pulley wheel & rope, with a 5-second idle head-scratch animation cycle when scrolling stops. |
| 2026-12-14 | Moved the scroll-driven character-pulling-string into the 3D Three.js background (`#three-scroll-canvas`) alongside the Rubik's Cube and removed the 2D corner SVG widget. |
| 2026-12-14 | Converted all card surfaces and footer to translucent frosted-glass blur (`--glass-bg` + `backdrop-filter: blur(12px)`); added `#string-puller` SVG character that continuously pulls a string as you scroll up or down. |
| 2026-12-14 | Fixed Three.js UMD CDN (`0.147.0`) and `z-index` layering so the 3D Rubik's Cube is visible across sections; added radial-masked frosted-glass `backdrop-filter: blur` lens to `.cursor-glow`. |
| 2026-12-14 | Replaced wireframe 3D background with a deterministic scroll-solving 3×3×3 Three.js Rubik's Cube (solves on scroll down, unscrambles on scroll up) alongside the curved linear-gradient SVG ribbons; fixed Light Mode theme tokens on the "Know more about me! :)" banner and highlight cards. |
| 2026-12-14 | Added generated showcase images for Mini LMS (`project_minilms.jpg`) and bAI (`project_bai.jpg`); added continuous scroll-animated curved linear-gradient SVG ribbons + Three.js 3D WebGL background (`#three-scroll-canvas`). |
| 2026-12-14 | Set `assets/images/profile/jex.jpg` as favicon; upgraded "Know more about me! :)" banner into an interactive highlights & quick-actions hub; updated Projects to AquaFumes Inventory System, Mini LMS, and bAI (`https://baistudio.vercel.app`). |
| 2026-12-14 | Removed Lenis wheel-hijacking for zero-lag native scrolling; restored `404.gif`, `404white.gif`, and `error.gif` into `assets/images/gifs/`; added cursor spotlight, magnetic buttons, 3D tilt/spotlight cards, filterable tech marquee, `Ctrl+K` Command Palette, and toast notifications. |
| 2026-12-14 | Redesigned portfolio to flat modern UI; organized active files into `src/` and `assets/`, archived unused template files into `legacy/`, and created `docs/ARCHITECTURE_MAP.md`. |
