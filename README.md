<div align="center">

# 🧠 NeuroAI — Next Generation AI SaaS Landing Page

**A premium, fully responsive AI SaaS landing page built with pure HTML, CSS & Vanilla JavaScript — no frameworks, no dependencies.**

<br/>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Phosphor Icons](https://img.shields.io/badge/Phosphor%20Icons-6366f1?style=flat-square)](https://phosphoricons.com/)
[![Google Fonts](https://img.shields.io/badge/Google%20Fonts-4285F4?style=flat-square&logo=google&logoColor=white)](https://fonts.google.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

<br/>

[🚀 Live Demo](#) &nbsp;·&nbsp; [📁 Repository](#-github-repository) &nbsp;·&nbsp; [🐛 Report Bug](#) &nbsp;·&nbsp; [✨ Request Feature](#)

</div>

---

## 📖 Description

**NeuroAI** is a professional, portfolio-worthy landing page for a fictional AI SaaS startup. Built entirely with **HTML, CSS, and Vanilla JavaScript** — without any frameworks or runtime dependencies — this project demonstrates mastery of modern front-end development, UI/UX design principles, and web accessibility standards.

The design features a **dark UI** aesthetic with **blue-to-purple gradients** and **glassmorphism** effects, drawing inspiration from top-tier SaaS products like Linear, Vercel, and Stripe.

> 💼 This project was built as part of an internship at **CodeOrbit**.

---

## ✨ Features

### 🎨 Design & UI
- **Dark mode** deep-space theme with a sophisticated, curated color palette
- **Glassmorphism** — frosted-glass cards using `backdrop-filter: blur()`
- **Gradient accents** — indigo-to-fuchsia gradients on headings, buttons, and icons
- **Custom scrollbar** styled to match the brand identity
- **Dual-font typography** — `Outfit` (headings) + `Inter` (body) from Google Fonts

### 🎞️ Animations
- **Loading screen** — elegant spinner that fades out before the page appears
- **Hero entrance** — staggered `fade-up` and `fade-in` CSS keyframe sequences
- **Scroll reveal** — smooth `translateY` + `opacity` transitions as sections enter the viewport
- **Floating hero image** — subtle 3D tilt `rotateX`/`rotateY` animation loop
- **Pulsing glow blobs** — animated ambient background orbs using `@keyframes pulseGlow`
- **Micro-interactions** — hover lifts, icon rotations, and border glows on all interactive elements

### 🏗️ Page Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Sticky, backdrop-blurred, responsive with mobile hamburger menu |
| 2 | **Hero** | Large heading, AI illustration, dual CTAs, trusted company logos |
| 3 | **Features** | 6 animated glassmorphic feature cards in a responsive grid |
| 4 | **How It Works** | 3-step process with gradient connecting lines |
| 5 | **Pricing** | 3-tier pricing cards with a highlighted "Most Popular" plan |
| 6 | **Testimonials** | Customer quote cards with 5-star ratings |
| 7 | **FAQ** | Smooth accordion with ARIA state management |
| 8 | **Newsletter** | Email subscription form with simulated async submission feedback |
| 9 | **Footer** | 4-column grid with social links and site navigation |

### ♿ Accessibility (A11y)
- Full **ARIA labels, roles, and states** (`aria-expanded`, `aria-hidden`, `aria-controls`)
- Semantic **HTML5 landmarks** (`<main>`, `<header>`, `<nav>`, `<section>`, `<footer>`)
- Keyboard-navigable components with visible **focus rings** (`:focus-visible`)
- **Visually hidden labels** for screen readers on all form inputs

### ⚡ Performance
- Scripts loaded with `defer` to eliminate render-blocking
- Google Fonts loaded with `preconnect` resource hints
- Images use `loading="lazy"` for deferred asset loading
- Zero runtime dependencies — no framework overhead or bundle size

### 🔍 SEO
- Full **Open Graph** and **Twitter Card** meta tags for rich social previews
- Descriptive `<title>` and `<meta name="description">`
- `<meta name="keywords">` and `<meta name="author">` tags
- `<meta name="theme-color">` for browser chrome theming on mobile
- Inline **SVG Emoji Favicon** — no external file needed

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure and accessibility |
| **CSS3** | Styling, animations, glassmorphism, responsive layout |
| **Vanilla JavaScript** | DOM manipulation, scroll effects, accordion, form handling |
| **CSS Grid & Flexbox** | Responsive multi-column layouts |
| **CSS Custom Properties** | Centralized design tokens (colors, fonts, transitions) |
| **Intersection Observer API** | Performant, non-janky scroll-reveal animations |
| **Google Fonts** | `Outfit` & `Inter` typefaces |
| **Phosphor Icons** | Lightweight, modern SVG icon library |

---

## 📁 Folder Structure

```
📦 Saas Landing Page/
│
├── 📄 index.html            # Main HTML — all sections, semantic markup & meta tags
│
├── 📁 css/
│   └── 🎨 style.css         # Variables, layout, components, animations, responsive
│
├── 📁 js/
│   └── ⚙️  script.js        # Navbar, FAQ accordion, scroll reveal, newsletter form
│
├── 📁 images/
│   └── 🖼️  hero.png         # AI-generated hero section illustration
│
└── 📄 README.md             # Project documentation (you are here)
```

---
## 📸 Screenshots

> _To capture screenshots, use the **GoFullPage** Chrome extension or press `F12` → device toolbar for mobile views._

### 🌟 Hero Section
| Desktop | Mobile |
|---------|--------|
| *(Add `.\assests\Hero.png"`)* | *(Add `.\assests\Hero.png"`)* |

### 🃏 Features Grid
*(Add `".\assests\features.png`)*

### 💰 Pricing Cards
*(Add `.\assests\prices.png`)*

### ❓ FAQ Accordion
*(Add `.\assests\faqs.png`)*

---

## 🔮 Future Improvements

- [ ] **Light / Dark mode toggle** with `prefers-color-scheme` media query support
- [ ] **Interactive canvas background** — animated neural network node visualization
- [ ] **Typewriter effect** on hero heading for dynamic text cycling
- [ ] **Pricing toggle** (Monthly / Annual billing) with animated value switchover
- [ ] **Cookie consent banner** for GDPR compliance
- [ ] **Blog / Articles section** with card layout and category tag filtering
- [ ] **Back-end integration** for newsletter form (Mailchimp API or EmailJS)
- [ ] **PWA support** — service worker + manifest for offline-first caching

---

## 📂 GitHub Repository

```
https://github.com/Devansh032409/CodeOrbit-SaaSLandingPage
```

> ⭐ If you found this project useful or impressive, please consider **starring the repository** — it helps a lot and means the world to a developer!

---

## 👨‍💻 Author

<div align="center">

**Devansh Sudhir Ahire**

[![GitHub](https://img.shields.io/badge/GitHub-devansh--ahire-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/devansh-ahire)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Devansh%20Ahire-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/devansh-ahire)

*Frontend Developer &nbsp;·&nbsp; AI Enthusiast &nbsp;·&nbsp; CodeOrbit Intern*

</div>

---

## 📄 License

This project is open-source and available under the **MIT License** — you are free to use, modify, and distribute it with proper attribution.

```
MIT License

Copyright (c) 2026 Devansh Sudhir Ahire

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

<div align="center">

Made with ❤️ and ☕ by **Devansh Sudhir Ahire**

</div>
