# CI and repository governance

This is a solo-maintained Next.js Pages Router portfolio. The checks are intentionally small: local hooks catch common mistakes early, GitHub Actions checks static quality and unit tests, and Vercel remains responsible for preview and production builds/deployments.

## Local workflow

- `npm run check:ci` runs ESLint and the Prettier check.
- `npm run check:push` adds the Jest unit tests.
- `npm run check` adds a production `next build` for a full local check.
- Husky runs lint-staged on commit (ESLint fixes then Prettier for staged JavaScript; Prettier for other supported staged text files) and `check:push` before push.
- The repository is JavaScript-only, so there is no TypeScript type-check job.

## GitHub Actions

The CI workflow runs static checks and unit tests in parallel. Its aggregator job is the single ordinary CI status to require on `main`. Workflows use least-privilege token permissions, full-SHA action pins with release comments, concurrency cancellation, and job timeouts. `npm ci` and the Node version in `.nvmrc` keep runner behavior aligned with local development.

GitHub Actions does not repeat the production build: Vercel's GitHub integration builds previews for pull requests and deploys the production branch. Keep the Vercel Node version aligned with `.nvmrc`; require its check only while the integration exposes a stable status name.

## Security and dependency updates

CodeQL scans JavaScript/TypeScript in its own workflow and gate. Dependency Review rejects pull requests that introduce high or critical advisories. Because this repository is public, these checks currently use GitHub's public-repository security availability and standard hosted runner policy.

Dependabot checks npm and GitHub Actions weekly. Patch/minor peer updates may be grouped, while major versions remain separate for manual review. Dependabot may open security or version update pull requests; the maintainer reviews and merges them manually. No workflow creates or auto-merges pull requests.

## `main` branch and action maintenance

After status names are confirmed, a repository ruleset may require the CI gate, Dependency Review, and stable Vercel deployment check on `main`. Required approvals remain zero because this is a solo-maintained repository. CodeQL should become required only after its findings and signal quality have been reviewed. Ruleset changes are made manually and only with explicit approval.

Third-party Actions are pinned to immutable full commit SHAs, with release-version comments. Review Dependabot action updates and refresh the SHA only after checking the upstream release and compatibility notes.

## Secrets and agent tools

Never commit credentials. Keep local environment files out of Git; expose authentication to CI only through GitHub secrets and to local MCP servers only through environment variables or the host's secret input mechanism. Keep GitHub MCP in read-only mode unless a separate, explicitly approved task requires otherwise.

`AGENTS.md` is the shared project guidance. The root `.mcp.json` provides the pinned Next.js devtools MCP; `.cursor/mcp.json` is the Cursor-specific equivalent. The optional GitHub MCP uses the pinned official container in read-only mode and requires `GITHUB_PERSONAL_ACCESS_TOKEN` in the launching environment. Playwright MCP and Context7 are not configured: the first test layer is unit-only, and Next.js already bundles documentation matching the installed version. No custom skills or Cursor-only rules are maintained until a repeated need appears.

There are no promotion branches, scheduled promotion PRs, release-tag automation, automatic PR-creation workflows, or auto-merge workflows in this repository.
