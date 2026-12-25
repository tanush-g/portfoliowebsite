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
- Never commit directly on `main`; use short-lived feature branches. Stage only the intended paths or hunks—never `git add -A`. Make one concern per commit with an imperative subject (`[optional-ticket] Summary`); include tests with the code they cover. Keep each commit independently green. Package manifests and their lockfile update together; standalone formatting-only, lockfile-repair, and agent-tooling work gets its own commit. Never use `--no-verify`.
- Clarify ambiguity with targeted questions and recommend the simplest design with trade-offs. Approval is specific to the named action: ask in chat before pushes, PR creation, GitHub settings/rulesets, installs/upgrades, force operations, or hosting writes. Ask before starting work directly on `main`.
- Verify versions, configuration, and platform behavior against official docs or live state rather than memory; date-stamp volatile facts in permanent docs.
- Format and lint touched files only; do not run repo-wide autofixes. Fix issues by refactoring rather than adding ESLint disables or ignore entries. Remove dead code/dependencies instead of suppressing findings. Run the relevant check ladder before finishing.
- Destructive Git operations and force pushes are never automatic. Never print credentials; redact sensitive command output.
- Dependabot pull requests are reviewed and merged manually. Do not add PR-creation or auto-merge automation.
- Vercel's GitHub integration owns preview and production builds/deployments. Do not add a duplicate CI production build without an explicit reason.
- Keep this file short and current: living repository facts and commands only. Put one-off details in task/PR notes and update stale guidance in the same change.
