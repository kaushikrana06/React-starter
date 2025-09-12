# React Starter (Vite + TypeScript)

## Prereqs

* Node 20+
* npm 9+

## Development

```bash
npm i
npm run prepare   # install Husky hooks (first time)
npm run dev       # start local dev server
```

### Project Structure

* `.github/workflows/ci.yml` – GitHub Actions CI (lint, typecheck, test, build)

* `.github/dependabot.yml` – Weekly dependency update PRs

* `.husky/` – Git hooks: pre-commit (lint-staged) and commit-msg (Conventional Commits)

* `public/` – Static assets (copied as-is into build)

* `src/main.tsx` – Entry point (React root, Router, Providers)

* `src/app/App.tsx` – App shell component

* `src/app/providers.tsx` – Global providers (e.g., React Query, Theme)

* `src/app/routes.tsx` – React Router routes

* `src/pages/` – Route-level pages

* `src/components/` – Reusable UI components

* `src/features/` – Feature slices (UI + tests + API)

* `src/lib/` – Utilities (env parsing, clients)

* `src/styles/` – Global styles or Tailwind entrypoint

* `src/test/setupTests.ts` – Vitest setup (jest-dom, globals)

* `vite.config.ts` – Vite build/dev config + alias `@` to `src/`

* `vitest.config.ts` – Vitest config (plugins, alias, environment)

* `tsconfig.json` – Strict TypeScript config

* `tsconfig.paths.json` – Path aliases for clean imports

* `eslint.config.js` – ESLint flat config (React, TS, import/order)

* `.prettierrc.json` – Prettier rules

* `commitlint.config.cjs` – Enforce Conventional Commits

* `Dockerfile` – Multi-stage build + Nginx static serve

## Quality

```bash
npm run lint        # ESLint (auto-fix with: npm run lint -- --fix)
npm run typecheck   # TypeScript type-check only (optional)
npm test            # Vitest + Testing Library
```

## Build / Preview

```bash
npm run build       # typecheck + production build
npm run preview     # serve dist/ locally
```

## Deploy

* **Container**:

  ```bash
  docker build -t react-starter .
  docker run -p 8080:80 react-starter
  # open http://localhost:8080
  ```
* **Static hosting**: Upload `dist/` to Netlify, Vercel, S3 + CloudFront, or any static host.
