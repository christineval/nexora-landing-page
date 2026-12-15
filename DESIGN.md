# Design — Nexora Landing

Purple modern system (redesign 2026-12-15, user pin: keep purple + modern design).
Source of truth in code: `tailwind.config.js`, `src/styles/index.css`.

## Typography

- Family: Inter (`font-sans`), weights 400–800 loaded in `index.html`. Established face from the prior purple system; kept per user pin.
- Hero H1: 44px→58px→64px, extrabold, leading 1.02, tracking −0.03em, white on deep violet (`src/sections/Hero.jsx`).
- Section H2: 32px→44px extrabold tight (`SectionIntro.jsx`); no eyebrow kickers.
- Body: 15–19px, `text-muted` on light, violet-tinted whites on violet fields, leading 1.6+.
- Figures: tabular numerals (`tabular` class) for demo amounts; no mono costume.

## Color tokens (`tailwind.config.js`)

| Token       | Value     | Use                                                |
| ----------- | --------- | -------------------------------------------------- |
| ink         | `#17213b` | Headings, primary text on light                    |
| muted       | `#5a657c` | Secondary text on light (≥4.5:1 on paper/white)    |
| violet      | `#6d4de6` | Primary CTA, brand mark, accents, benefits band    |
| violetdark  | `#5c3bd1` | Primary hover, on-lilac text                       |
| deep        | `#2e1565` | Hero + closing fields (white text ≥10:1)           |
| deepsoft    | `#d9d2ff` | Secondary text on deep (10.35:1)                   |
| lilac       | `#f0ecff` | Tints, icon chips, active demo rows, flow pills    |
| lilacsoft   | `#e3dbff` | Tint variant (selection-adjacent)                  |
| paper       | `#f6f7fb` | Page background                                    |
| line        | `#e6e8f0` | Borders, dividers                                  |
| success     | `#147a54` | Defined token; currently sparingly used            |

Selection: white on `#6d4de6`. Theme-color: `#2e1565`. Benefits text `#efeaff` on violet: 4.64:1.

## Shape, shadow, motion

- Radii: buttons/inputs 12px (`rounded-xl`), cards 24px (`rounded-3xl`), hero/closing panels 28–32px, pills full.
- Shadows (soft, offset): `dashboard` violet-tinted for hero demo panel, `card` for video/closing/modal, `soft` for cards/buttons.
- Motion: color transitions only; smooth scroll; disabled under `prefers-reduced-motion` (`index.css`).

## Layout

- Max content width 1440px, px-6 mobile → `md:px-[84px]`.
- Hero: violet-drenched field, headline/subcopy/CTAs left (5fr), interactive receipt→ledger panel right (7fr) at `lg`; stacks on mobile.
- Features: bento — purchasing (OCR) featured 2×2, other five features fill the 3×3 grid.
- Benefits: full-width violet band. HowItWorks: 3 step cards + OCR video in rounded frame.
- Closing: deep violet panel with footer row inside.

## Components

- `Brand.jsx`: violet rounded square "N" + lowercase wordmark; `onDark` for violet fields, `compact` for footer.
- `Button.jsx`: `primary` (violet) / `primaryLight` (white on violet) / `secondary` / `secondaryDark`; `<a>` when `href`, else `<button>`; optional `ArrowUpRight`; focus-visible ring; min-height 52px.
- `Header.jsx`: sits on violet hero (white nav); desktop nav + Contact (modal); mobile hamburger with white dropdown panel (`aria-expanded`/`aria-controls`).
- `SectionIntro.jsx`: H2 + description; no eyebrow.
- `ReceiptLedger.jsx`: interactive illustrative demo — pick a receipt line, its stock-ledger row highlights and a `+qty IN` chip appears; `aria-pressed`, `aria-live` ledger; figures labelled demo/illustrative.
- CTA URL: `siteConfig.getStartedUrl` (`VITE_GET_STARTED_URL` override, deployed-URL fallback; real registration URL still open per PRODUCT.md).
- Contact modal (`Contact.jsx`): focus trap, Escape/backdrop close, scroll lock, labelled fields; honest not-connected notice (no backend yet).

## Accessibility baseline (current code)

- Focus-visible rings themed violet/white per surface; nav toggle labelled; modal `role=dialog` `aria-modal` labelled, initial focus on Name.
- Known limits: no product-specific a11y standard established (PRODUCT.md); interactive-state captures (modal/menu open) not yet screenshot-verified.
