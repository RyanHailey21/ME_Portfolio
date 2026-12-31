# Portfolio development

Build a static Astro site hosted under `/ME_Portfolio/` on GitHub Pages.
Use the latest Node LTS and npm. A clean checkout needs no personal records.

## Commands

- Install with `npm ci` and start with `npm run dev`.
- Check types and content with `npm run check`.
- Run `npx playwright install chromium --only-shell` once and after browser upgrades.
- Run `npm run verify` for the checks, production build and tests.
- For a focused test, build with `npm run build` first, then run
  `npx playwright test tests/portfolio.spec.ts -g "visible models"`.
- Serve the production output with `npm run preview`.

## Working agreements

- Prefer native HTML and maintained primitives. Keep custom code for distinctive layout and CAD interactions.
- Use `src/lib/profile.ts` for public links and base paths. Keep the site usable without WebGL.
- Use current compatible package ranges and commit the tested npm lockfile. Plan breaking changes separately.
- For project edits read [project rules](src/content/projects/AGENTS.md) and [review notes](docs/portfolio-review.md).
- Parallel editors should use independent checkouts, e.g.
  `git worktree add -b task-name ../portfolio-task HEAD`. Install there with `npm ci`.
  Worktrees start from committed files. Keep private inputs and local preferences out of them.
- For résumé work only, use `update-resume` or [the private workflow](docs/resume-workflow.md).
  Site work never needs the private folder. Keep the public PDF unchanged unless Ryan approves a replacement.

## Code Review Rules

- Flag private information, student identifiers, résumé drafts, candidate bullets, credentials and machine settings.
  Describe the location without quoting sensitive values.
- Reject unsupported metrics, ownership, dates or test results. Distinguish individual contributions from team results.
- Keep employer details within Ryan's approved public scope. Never infer restricted technical details.
- Preserve published slugs, including historical spelling, and check subpath links and the PDF download.
- Check keyboard focus, touch scrolling, reduced motion, pause controls and static fallbacks on mobile and desktop.
- Run `npm audit` and `npm run verify` before release. Only main may deploy.
