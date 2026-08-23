# Magnetic Expansion

Marketing website for **Magnetic Expansion** — a web design agency for local businesses. Built with Vite, React, and Tailwind CSS.

**Tagline:** Website built for local businesses. Growth.

## Sections

1. Hero — tagline + CTA
2. Services — Custom Website Design, Local SEO Optimization, Website Maintenance & Support
3. Process — 4-step "how it works"
4. Portfolio — placeholder case studies
5. Testimonials
6. FAQ (accordion)
7. Contact / CTA footer

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

Output is written to `dist/`.

## Project structure

```
magnetic-expansion/
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Services.jsx
│       ├── Process.jsx
│       ├── Portfolio.jsx
│       ├── Testimonials.jsx
│       ├── FAQ.jsx
│       └── ContactFooter.jsx
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Customizing

- Colors: `tailwind.config.js` (`ink`, `cyan.glow`, `ember`)
- Copy & placeholder content: edit the arrays at the top of each file in `src/components/`
- Fonts: Space Grotesk (headings) + Inter (body), loaded via Google Fonts in `index.html`
