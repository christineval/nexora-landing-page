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
