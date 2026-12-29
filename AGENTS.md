# Repository Rules

## Stack & Package Management
- This site is built with Astro (`output: "static"`, `outDir: "./build"`), TypeScript, and Yarn (`yarn.lock`).
- Do not commit `package-lock.json` — manage dependencies with Yarn only.
- When adding or upgrading packages, install current compatible versions (e.g. `yarn add <pkg>@latest`) instead of hardcoding stale version ranges. Keep `engines.node` in `package.json` aligned with `astro` and `.nvmrc`.

## Pre-Push Security & Verification (Required)
Before pushing any commit to the remote repository:
1. **Run a security vulnerability check:** Run `yarn audit` (and check open Dependabot alerts when touching dependencies).
   - Resolve any patchable direct or transitive vulnerabilities before pushing (e.g. upgrade affected packages or refresh `yarn.lock`).
   - If an advisory is strictly blocked on an upstream transitive dependency with no compatible fix, explicitly report it before/when pushing rather than ignoring it silently.
2. **Typecheck and build:** Run `yarn run check` (`astro check` — do not confuse with Yarn v1's built-in `yarn check`) and `yarn build`, confirming 0 errors and a clean static build.

## Git
- Keep commits atomic and focused with clear commit messages.
- Do not modify `public/files/Resume.pdf` unless explicitly requested.
