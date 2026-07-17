# DESIGN.md — Design tokens & patterns

Source of truth for the portfolio's visual system. Extracted from the approved
Claude Design prototype (`Vinson Portfolio.dc.html`). **Never invent new tokens —
extend this system.** Colors live as CSS variables in `src/index.css`; Tailwind
utilities (`bg-card`, `text-muted`, …) map to them in `tailwind.config.js`.

## Color tokens

| Token           | Tailwind        | Light                 | Dark                  | Use                          |
| --------------- | --------------- | --------------------- | --------------------- | ---------------------------- |
| `--bg`          | `bg-bg`         | `#faf8f5`             | `#171614`             | Page background              |
| `--card`        | `bg-card`       | `#ffffff`             | `#201e1b`             | Cards, nav, buttons          |
| `--ink`         | `text-ink`      | `#1c1a17`             | `#f2efe9`             | Primary text                 |
| `--muted`       | `text-muted`    | `#57514b`             | `#b8b1a6`             | Body copy                    |
| `--faint`       | `text-faint`    | `#8a8178`             | `#8a8178`             | Labels, captions             |
| `--line`        | `border-line`   | `#eae4da`             | `#322f2a`             | Borders, dividers            |
| `--chip`        | `bg-chip`       | `#f2ede5`             | `#2a2723`             | Skill/tech pills             |
| `--accent`      | `text-accent`   | `oklch(0.52 0.15 250)`| `oklch(0.68 0.13 250)`| Links, CTAs, accent marks    |
| `--accent-soft` | `bg-accent-soft`| `oklch(0.95 0.02 250)`| `oklch(0.28 0.04 250)`| Contact panel, hero glow     |
| `--nav`         | —               | `rgba(250,248,245,.85)`| `rgba(23,22,20,.85)` | Sticky nav (backdrop-blur)   |

Accent is intentionally **oklch** (a cool blue) for perceptual consistency across
light/dark — do not convert to hex. Dark mode is the default theme.

## Typography

- Family: system sans stack (`-apple-system, BlinkMacSystemFont, 'SF Pro Display', …`).
- Hero `h1`: `clamp(34px, 5vw, 52px)`, weight 700, `letter-spacing:-0.02em`, `text-wrap:balance`.
- Section labels (`h2`): 12.5px, weight 600, `letter-spacing:0.1em`, uppercase, `--faint`,
  preceded by a 24×2px accent tick.
- Body: 15–17px, `line-height:1.6`, `--muted`, `text-wrap:pretty`.
- Stat numbers: 26px, weight 800.

## Spacing & shape

- Content max-width: `1040px`, gutter `32px`.
- Section rhythm: `88px` vertical gap between `<main>` sections.
- Card radius: `18px` (project/contact), `16px` (skills/education). Pills: `99px`.
- Card padding: `32px 34px` (projects), `22px 24px` (skills).

## Motion

- Easing: `cubic-bezier(0.22, 0.61, 0.36, 1)` (token: `ease-soft`).
- Hero: staggered `vpFadeUp` (0.1s → 0.46s).
- Scroll reveal: IntersectionObserver adds opacity/translateY with batched stagger.
- Card hover: `translateY(-5px)` + soft shadow.
- Floating hero accents: `vpFloat` 7–9s loops.
- **All motion is disabled under `prefers-reduced-motion: reduce`.**

## Components

- **Nav** — sticky, blurred, `VP` wordmark, section anchors, accent Contact link, theme toggle (44×44 circle button, meets WCAG target size).
- **ProgressBar** — 3px fixed top bar, width tracks scroll.
- **Hero** — centered; radial accent glow; name + tagline + CTAs + 4-stat row.
- **Project card** — hook → problem/approach/impact grid → tech pills → links.
- **Experience** — ruled two-column timeline (date | detail).
- **Skills / Education** — auto-fit card grids.
- **About** — copy + interactive basketball canvas game (`HoopsGame`).
- **Contact** — `--accent-soft` panel, email/GitHub/LinkedIn CTAs.
