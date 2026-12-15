# Nexora landing page

Responsive implementation of the [Nexora ERP landing page on Figma](https://www.figma.com/design/12FKTmFr5kcqT7ab0EWuIs/Nexora-%E2%80%94-ERP-Landing-Page?node-id=1-2).

## Stack

React 19, Vite 6, Tailwind CSS 3, Lucide icons, Prettier. A static front end that does not need a backend.

## Start

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run format:check
npm run build
npm run preview
```

## Structure

- `src/sections/`: one component per landing-page section
- `src/components/`: shared presentational components
- `src/models/`: immutable content classes (object-oriented data layer)
- `src/data/`: repository class supplying feature, benefit, and process content
- `src/config/`: site navigation and CTA URL
- `src/styles/`: Tailwind CSS setup

React UI is built with composable function components; OOP is applied where it is useful (content domain/repository), rather than forcing React views into classes.

## Deploy to Vercel

1. Push this directory to GitHub.
2. In Vercel, **Add New → Project**, import the repository.
3. Framework preset: **Vite**. Build: `npm run build`. Output directory: `dist`.
4. Optionally set `VITE_GET_STARTED_URL` to your real registration URL.
5. Deploy. `vercel.json` contains matching defaults.

**Before launch:** The example dashboard shows illustrative numbers, not live ERP data. The Get started button points to the page's final call-to-action section by default. Set `VITE_GET_STARTED_URL` to the real sign-up page when your backend is ready; avoid pointing it at an unrelated destination.
