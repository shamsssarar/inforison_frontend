# Inforisen — SMM Panel Landing Page

A dark-mode, responsive marketing website for **Inforisen**, a wholesale Social Media Marketing (SMM) panel serving resellers, creators, agencies, and businesses worldwide. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** directly from the Figma design system.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16.5](https://nextjs.org) (App Router, Turbopack, Cache Components) |
| **UI Library** | [React 19](https://react.dev) + [TypeScript 5](https://www.typescriptlang.org) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) + custom CSS gradient borders & tokens |
| **Animation** | [Framer Motion 15](https://motion.dev) |
| **Icons & Media** | `next/image`, `next/font/google` (`Geist`, `Geist Mono`, `Inter`, `Poetsen One`), SVG icons & optimized Retina PNGs |
| **Linting** | ESLint 10 (`eslint-config-next`) |

---

## Key Features

- **Magnetic Curtain & Kinetic Wordmark Preloader** — Preloads webfonts (`document.fonts.ready`) and critical hero imagery while illuminating the `Inforisen` wordmark left-to-right with milestone sparkles, tabular progress counter, `Skip` / `Esc` dismissal, and `prefers-reduced-motion` support.
- **Interactive Sections** — Platform service switcher (`13` social platforms), interactive 5-step onboarding cards, swipeable feature slider, dual Framer Motion accordions (`Who Can Benefit` & `FAQ`), and a 4-card peeking testimonial carousel with a clickable/keyboard-accessible gradient progress bar.
- **Responsive Design System** — Shared `<Container>` (`max-w-[1280px] 2xl:max-w-[1400px]`) aligns foreground content to Figma's `1400px` grid on `2xl` viewports while keeping glows, backdrops, and watermarks full-bleed across desktop, laptop, tablet, and mobile viewports without horizontal overflow.
- **Scroll & Asset Performance** — Root dark canvas (`#050505` + `color-scheme: dark`), CSS `content-visibility: auto` and `contain: layout style paint` on below-the-fold sections, and compressed Retina PNG assets (`~95%` payload reduction).

---

## Page Architecture

Sections rendered in [src/app/page.tsx](src/app/page.tsx) in Figma order:

1. **Preloader** (`src/components/ui/Preloader.tsx`) — Kinetic wordmark liquid-fill reveal and obsidian curtain transition
2. **Navbar** (`src/components/layout/Navbar.tsx`) — Sticky header with desktop navigation and responsive mobile drawer
3. **Hero** (`src/components/sections/Hero.tsx`) — Headline, value proposition, dual CTAs, and 3D social hero composition
4. **Global Growth** (`src/components/sections/GlobalGrowth.tsx`) — Brand positioning statement with floating star accents
5. **Counter** (`src/components/sections/Counter.tsx`) — 6-card platform statistics grid (`Total active users`, `Total Orders`, etc.)
6. **SMM Panel Services** (`src/components/sections/SmmPanelServices.tsx`) — Interactive 13-platform selector tabs and dynamic preview card
7. **How to Use Our SMM Panel** (`src/components/sections/HowToUsePanel.tsx`) — 5-step onboarding cards with Roman-numeral badges over a full-bleed World Map
8. **Payment Methods** (`src/components/sections/PaymentMethods.tsx`) — Orbital payment network showcase (`Visa`, `Mastercard`, `Amex`, `UnionPay`, `bKash`, `Nagad`, `Upay`, `Nexus Pay`)
9. **Key Features** (`src/components/sections/KeyFeatures.tsx`) — 3-card feature grid / mobile carousel (`API Integration`, `Mass Order`, `Drip Feed System`)
10. **Story Behind Inforisen** (`src/components/sections/StoryBehind.tsx`) — Brand narrative and custom illustration
11. **The Key Power** (`src/components/sections/KeyPower.tsx`) — 9-card benefit grid with alternating dark/orange gradient tones
12. **Who Can Benefit** (`src/components/sections/WhoCanBenefit.tsx`) — Interactive 6-item audience accordion
13. **Affiliate & Child Panel** (`src/components/sections/AffiliatePanel.tsx`) — Partner program spotlight with layered 3D composition
14. **Why Users Choose Us** (`src/components/sections/WhyChooseUs.tsx`) — 5-star review cards (`Google`, `Trustpilot`, `Facebook`) over a radial wedge backdrop
15. **Client Feedback** (`src/components/sections/ClientFeedback.tsx`) — Full-bleed peeking testimonial carousel with interactive progress scrubber
16. **Best SMM Panel Provider By Countries** (`src/components/sections/CountriesSection.tsx`) — Staggered 4-country timeline (`USA`, `India`, `Bangladesh`, `UK`) with SVG connector and flag summary card
17. **FAQ** (`src/components/sections/FaqSection.tsx`) — 7-item interactive FAQ accordion over a mirrored dark-overlay backdrop
18. **Our Blogs** (`src/components/sections/OurBlogs.tsx`) — 3-column recent blog post grid with category pills
19. **Payment Gateways** (`src/components/sections/PaymentGateways.tsx`) — `Pay Station` (16 methods) and `EPS` (14 methods) verified gateway showcases
20. **Footer** (`src/components/layout/Footer.tsx`) — Composite flare backdrop, 3D social links, 5-column directory, copyright bar, and louvered glass watermark

---

## Project Structure

```text
inforisen-frontend/
├── public/
│   ├── icons/                # SVG icons, wordmarks, timeline connectors, payment SVGs
│   └── images/               # Optimized PNG/WebP assets grouped by section
│       ├── backgrounds/
│       ├── blogs/
│       ├── countries/
│       ├── decorations/
│       ├── faq/
│       ├── features/
│       ├── footer/
│       ├── gateways/
│       ├── hero/
│       ├── payments/
│       ├── services/
│       ├── social/
│       └── testimonials/
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens, gradient borders, section styles, paint containment
│   │   ├── layout.tsx        # Root layout, Google Fonts, metadata
│   │   └── page.tsx          # Home page composition
│   └── components/
│       ├── layout/           # Navbar, Footer
│       ├── sections/         # Modular page sections
│       └── ui/               # Container, SectionIntro, GradientLink, Preloader
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm** `10+` (or `pnpm` / `yarn`)

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the project |
| `npx tsc --noEmit` | Runs strict TypeScript type-checking |

---

## Design Tokens

Core theme variables defined in [src/app/globals.css](src/app/globals.css):

- **Canvas Background**: `#050505`
- **Card Surface**: `#231F20`
- **Primary Accent**: `#FF8A3D` → `#FE6511`
- **Champagne Highlight**: `#FDF5A6`
- **Border Accent**: `#8F542E`
- **Primary Text**: `#F7F2F2`
- **Body Text**: `#D2D2D2`

---

## Deployment

Deploy directly on [Vercel](https://vercel.com) or any Node.js hosting platform supporting Next.js 16:

```bash
npm run build
npm run start
```
