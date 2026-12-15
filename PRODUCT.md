# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Confirmed in the init interview: the primary user is the owner of a growing business, managing day-to-day operations. Their job is to keep inventory, sales, purchasing, customers, and finance organised together, with less manual work and clearer decisions, rather than switching between spreadsheets and disconnected tools (current site copy: `src/sections/Hero.jsx`, `src/sections/Features.jsx`).

Open decisions — not established by the repository or the interview, and not to be invented: the target industry or industries, business size beyond "growing businesses", and geography or market. The peso amounts in the hero receipt demo (`src/components/ReceiptLedger.jsx`) are illustrative only (see Evidence on Hand) and are not evidence of a market.

## Product Purpose

Nexora is presented as one connected ERP workspace that brings inventory, sales, purchasing, customers, and finance together. Its stated purpose in the current copy is to reduce repetitive encoding and manual work, keep important records in one place, make stock changes and their sources visible, and support better decisions from organised transaction data (current site copy: `src/data/landingData.js`, `src/sections/Benefits.jsx`).

No measured success metric is on hand. Those stated outcomes are the current product claims, not evidenced results.

## Positioning

Confirmed in the init interview: one connected workspace for all essential business operations, as opposed to spreadsheets, multiple files, and disconnected tools. The connective mechanism described in the copy is that operational records stay tied together — inventory movements show the source of stock changes, ledger entries are tied to business operations, and reports draw on organised sales, purchase, and stock data (`src/data/landingData.js`).

Supplier receipt scanning with OCR is a featured capability, not the confirmed headline position: upload a supplier receipt, let OCR capture the supplier, products, quantities, and prices, review the details, match or add products, then update inventory without retyping every line (`src/data/landingData.js`; demo at `public/video/nexora.mp4`).

## Operating Context

The workflow described in the current copy has three stages: set up the workspace (products, customers, suppliers); run daily operations (create sales and purchases, manage stock, track transactions — including walk-in customers); and review progress (reports and ledger records) (`src/data/landingData.js`, `src/sections/HowItWorks.jsx`).

Factual inputs and rituals: supplier receipts as documents for the OCR flow, and the files/tools these records currently replace — spreadsheets, multiple files, and disconnected tools (`src/sections/Features.jsx`, `src/sections/Benefits.jsx`).

This repository is the static landing page for Nexora (`README.md`): a front end that does not need a backend, deployed to Vercel with the Vite preset (`vercel.json`, `README.md`).

## Capabilities and Constraints

Confirmed capabilities described in the current copy and data layer (`src/data/landingData.js`):

- Inventory management: products, stock movements, opening balances, and item availability.
- Sales & orders: sales orders, walk-in customer support, and transaction history.
- Purchasing via supplier receipt scanning (OCR), with review, product matching/adding, and inventory update.
- Customer records.
- Finance & ledger: ledger entries tied to business operations.
- Reports & insights across sales, purchases, stock, and operational trends.

Observed current-code constraints (repository evidence, not interview confirmations):

- The contact modal collects name, email, phone, and message, with labelled fields, an initial focus on the name field, Escape/backdrop close, and a focus trap, but it has no backend delivery: submitting shows an honest "form isn't connected yet" notice instead of a fake success (`src/sections/Contact.jsx`).
- No real registration URL is wired in: `VITE_GET_STARTED_URL` is documented in `README.md` and `.env.example`; `src/config/site.js` falls back to the deployed app URL `https://nexora-psi-inky.vercel.app/`; the hero primary CTA ("Open the Nexora app") uses `siteConfig.getStartedUrl` (`src/sections/Hero.jsx`, `src/config/site.js`). The real registration/onboarding destination remains an open decision.
- Terminology to preserve: Nexora, inventory movements, opening balances, walk-in sale/customer, ledger entries, supplier receipt scanning/OCR.

Open decisions: the real registration URL and contact-form delivery (above); any pricing, licensing, or deployment claims beyond the documented Vercel/Vite setup. No product-specific accessibility standard or user need was established in this init — do not claim one.

## Brand Commitments

- Name: Nexora, written "nexora" in the wordmark (`src/components/Brand.jsx`, `src/config/site.js`).
- Taglines in current copy: "Business operations, thoughtfully connected." and "One platform. Every business operation." (`index.html`, `src/sections/Hero.jsx`, `src/sections/Closing.jsx`).
- Assets on hand: `public/logo/nexora-logo.png` (favicon/logo, `index.html`) and `public/video/nexora.mp4` (OCR receipt-scanning demo, `src/sections/HowItWorks.jsx`).
- Source reference: this page is a responsive implementation of the [Nexora ERP landing page on Figma](https://www.figma.com/design/12FKTmFr5kcqT7ab0EWuIs/Nexora-%E2%80%94-ERP-Landing-Page?node-id=1-2) (link in `README.md`).

No binding visual constraint was volunteered during init; visual worlds are not recorded here.

## Evidence on Hand

Confirmed in the init interview and verified in the repository: there are no testimonials, named customers or customer logos, case studies, pricing, benchmarks, press coverage, or measured results on hand. Future work must not fabricate any of these.

- The hero receipt demo (`src/components/ReceiptLedger.jsx`) is illustrative and interactive only: peso amounts and demo products, not live ERP data (`README.md`, `src/components/ReceiptLedger.jsx`).
- Real content on hand: the current landing-page copy and capability/benefit/process data in `src/data/landingData.js`, the OCR demo video at `public/video/nexora.mp4`, the logo at `public/logo/nexora-logo.png`, and the external Figma source linked from `README.md`.

## Product Principles

Derived from the confirmed positioning and the current copy; these are product principles, not visual recipes:

1. One source of truth: keep important records together instead of updating multiple files.
2. Less repetitive encoding: automate capture where the copy supports it (OCR receipt scanning with human review and product matching) and streamline purchasing and sales.
3. Visibility tied to source: stock changes, ledger entries, and reports should trace back to the transactions and movements behind them.
4. Essentials, connected: serve a growing business's essential operations in one workspace rather than forcing switches between disconnected tools.
