# NEXUS AI — Ultra-Premium Futuristic Landing Page

A cinematic, highly interactive AI product landing page built with TypeScript, SCSS, Webpack, GSAP, Anime.js, and Lenis smooth scroll.

---

## 🚀 Tech Stack

| Tool | Purpose |
|------|---------|
| **TypeScript 5** | Fully typed, modular architecture |
| **SCSS / Sass** | Design tokens, mixins, component styles |
| **Webpack 5** | Bundling, code splitting, dev server |
| **GSAP 3** | Hero animations, scroll reveals, magnetic buttons, parallax |
| **Anime.js 3** | Radar blips, form effects, card glow, micro-interactions |
| **Lenis** | Cinematic smooth scrolling, GSAP sync |
| **Canvas 2D** | Particle system with mouse interaction |

---

## 📁 Project Structure

```
nexus-ai/
├── src/
│   ├── index.html          # HTML template (semantic, accessible)
│   ├── scss/
│   │   ├── main.scss       # Entry — imports all partials
│   │   ├── _variables.scss # Design tokens (colors, fonts, easing)
│   │   ├── _mixins.scss    # Reusable SCSS mixins
│   │   ├── _reset.scss     # Base reset & utilities
│   │   ├── _animations.scss# All @keyframe declarations
│   │   ├── _loader.scss    # Loading screen
│   │   ├── _cursor.scss    # Custom cursor
│   │   ├── _nav.scss       # Navigation + noise + canvas
│   │   ├── _hero.scss      # Hero section + buttons
│   │   └── _sections.scss  # All content sections
│   └── ts/
│       ├── main.ts         # App entry point
│       ├── types.ts        # TypeScript interfaces
│       ├── loader.ts       # Cinematic loader
│       ├── particles.ts    # Canvas particle system
│       ├── cursor.ts       # Custom cursor controller
│       ├── smoothScroll.ts # Lenis + GSAP sync
│       ├── animations.ts   # GSAP animations
│       └── animeEffects.ts # Anime.js micro-interactions
├── public/
│   └── assets/             # Static assets (images, icons)
├── dist/                   # Build output (generated)
├── webpack.config.js       # Webpack config (dev + prod)
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies & scripts
└── README.md
```

---

## ⚙️ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start dev server

```bash
npm run dev
```

Opens at `http://localhost:3000` with HMR (hot module replacement).

### 3. Production build

```bash
npm run build
```

Output goes to `dist/` with:
- Content-hashed filenames (`bundle.abc12345.js`)
- Minified JS (Terser) and CSS (cssnano)
- Vendor chunk split (`vendors.js` for node_modules)
- Optimized HTML (`index.html`)

---

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `$c-orange` | `#ff6b2b` | Primary accent, CTAs |
| `$c-red`    | `#ff2d55` | Gradient endpoint |
| `$c-blue`   | `#2d8fff` | Secondary accent |
| `$c-cyan`   | `#00d4ff` | Live indicators, radar |
| `$c-bg`     | `#050507` | Page background |

### Typography
- **Display**: Syne (800 weight) — headlines
- **Mono**: Space Mono — labels, badges, code
- **Body**: DM Sans (300–500) — body copy

### Easing curves
- `$ease-silk` — `cubic-bezier(0.22, 1, 0.36, 1)` — smooth reveals
- `$ease-snap` — `cubic-bezier(0.34, 1.56, 0.64, 1)` — elastic snaps

---

## ✨ Features

### Hero Section
- Staggered word-by-word text reveal (GSAP)
- Animated gradient headline
- Floating blur orbs with scroll parallax
- Hero badge with live-pulse dot
- Magnetic CTA buttons with elastic snap-back
- Scroll indicator with animated line

### Particle System (Canvas)
- 120+ floating particles with color variants
- Connection lines between nearby particles
- Mouse repel interaction
- Smooth fade in/out lifecycle

### AI Dashboard
- Animated radar with sweep rotation
- Live blips spawned via Anime.js
- Floating metric cards (Neural Load, Active Nodes, Throughput)
- Animated chart bars

### Animations
- Scroll-triggered reveals: `reveal`, `reveal-left`, `reveal-right`, `reveal-scale`
- Batch animations for feature/pricing cards
- Animated stat counters (count-up on scroll entry)
- SVG path draw animation (About section)
- Parallax for orbs, HUD panel, section titles

### UX
- Custom cursor (dot + ring with lerp smoothing)
- Mouse glow follower
- Glassmorphism panels throughout
- Infinite auto-scroll testimonial carousel (CSS)
- Form focus label animations
- Form submit success state with color transition

---

## 🔧 Customization

### Change brand name
Search-replace `NEXUS` in `src/index.html`.

### Change colors
Edit `src/scss/_variables.scss` — all colors flow through CSS custom properties.

### Add a section
1. Add HTML to `src/index.html`
2. Add styles to `src/scss/_sections.scss`
3. Add `.reveal` class for auto scroll animation

### Add a new animation
Create `src/ts/myAnimation.ts`, export a class, import and call in `src/ts/main.ts`.

---

## 📦 Build Output

```
dist/
├── index.html                    # Minified HTML
├── js/
│   ├── bundle.abc12345.js        # App code
│   └── vendors.def67890.js       # node_modules chunk
└── css/
    └── styles.ghi11121.css       # Extracted + minified CSS
```

---

## 🌐 Deployment

Drop the `dist/` folder onto any static host:

- **Netlify**: drag-drop or `netlify deploy --dir=dist`
- **Vercel**: `vercel --prod`
- **GitHub Pages**: push `dist/` to `gh-pages` branch
- **AWS S3 + CloudFront**: upload `dist/` contents
- **Nginx**: set root to `dist/`, add `try_files $uri /index.html`

---

## 📄 License

MIT — free to use and modify.
