# Mega Tech Fest · React

A dark-cosmic landing page for Tech Titans' 2026 tech fest, built with Vite + React.

## Getting started

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
mega-tech-fest-react/
├── index.html              ← Vite entry (Google Fonts loaded here)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            ← React entry
    ├── App.jsx             ← Page composition
    ├── index.css           ← All styles (design tokens, components, responsive)
    ├── hooks/
    │   └── useReveal.js    ← IntersectionObserver scroll-reveal hook
    └── components/
        ├── Starfield.jsx   ← Animated canvas background + shooting stars
        ├── CursorGlow.jsx  ← Mouse-follow glow
        ├── ScrollProgress.jsx
        ├── Nav.jsx
        ├── Hero.jsx
        ├── Section.jsx     ← Shared section header wrapper
        ├── About.jsx
        ├── Overview.jsx
        ├── Schedule.jsx    ← Tabbed interface
        ├── Outcomes.jsx
        ├── Risk.jsx
        ├── Team.jsx
        └── Footer.jsx
```

## Features

- Animated starfield + occasional shooting stars (canvas)
- Scroll-reveal with IntersectionObserver
- Tabbed schedule with per-tab color accents
- Magnetic buttons (lean toward cursor)
- Cursor glow trail
- Scroll progress bar
- Glowing hero title
- Mobile menu
- Fully responsive
- Respects `prefers-reduced-motion`
