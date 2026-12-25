# Repository guidance

## Project shape

- This is a JavaScript-only Next.js 16.2.6 site using the Pages Router. Keep routes under `pages/` and reusable UI under `components/` unless a deliberate migration is approved.
- Before changing Next.js APIs or conventions, read the relevant version-matched documentation under `node_modules/next/dist/docs/`.
- Preserve the existing ESLint and Prettier conventions. Use the local npm scripts rather than global tools.

## Validation

- Use Node.js from `.nvmrc` and install with `npm ci`.
- Run `npm run check:ci` for lint and formatting, `npm run test:ci` for unit tests, and `npm run check` for all local checks plus a production build.
- Put tests under `tests/`, not under `pages/` (files in `pages/` become routes).
- Prefer behavior-focused component tests using accessible roles, names, and attributes; avoid snapshots unless a concrete need is established.

## Safety and workflow

- Never commit credentials. Keep local `.env*` files out of version control; use environment variables or the host's secret store for credentials.
- Do not push to `main`, push branches, create or merge pull requests, or change GitHub settings without explicit approval in chat. Ask before working directly on `main`.
- Dependabot pull requests are reviewed and merged manually. Do not add PR-creation or auto-merge automation.
- Vercel's GitHub integration owns preview and production builds/deployments. Do not add a duplicate CI production build without an explicit reason.
