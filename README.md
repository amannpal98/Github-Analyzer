# GitHub Analyzer

A small React + Vite web app for analyzing GitHub repositories. This repository contains a Vite-powered React frontend scaffolded with TailwindCSS and ESLint.

## What this project contains

- React 18 + Vite
- TailwindCSS for styling
- ESLint configuration for linting

## Prerequisites

- Node.js (v18 or newer recommended)
- npm (bundled with Node) or another package manager

## Install

From the project root, install dependencies:

```bash
npm install
```

## Development (run locally)

Start the Vite dev server with hot-reload:

```bash
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This writes the production-ready files to the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Lint

Run ESLint across the project:

```bash
npm run lint
```

## Project structure (high level)

- `index.html` — app entry HTML
- `src/` — React source files
- `public/` — static assets
- `vite.config.js` — Vite configuration
- `tailwind.config.cjs` & `postcss.config.cjs` — Tailwind/PostCSS config

## Contributing

1. Fork the repo and create a feature branch.
2. Make changes and add tests where appropriate.
3. Open a PR with a clear description of your changes.

## License

This project does not include a license file. Add a license (`LICENSE`) if you plan to allow reuse.

---

If you'd like, I can also:

- commit this README and other project files, or
- create a GitHub repository and push the commits for you.

Tell me which next step you want.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
