# Portfolio development

Build a static Astro site hosted under `/ME_Portfolio/` on GitHub Pages.
Use the latest Node LTS and npm. A clean checkout needs no personal records.

## Commands

- Install with `npm ci` and start with `npm run dev`.
- Choose the smallest [check](README.md#verify-a-change) covering the edit. For example,
  `npm test -- -g drone` builds and tests drone playback in one step.
- For a small isolated edit, run the focused check locally and let CI run the full suite
  before publication. Run `npm run verify` locally for shared code, dependencies or workflow changes.
- Serve the production output with `npm run preview`.

## Working agreements

- Start changes on a dedicated branch from current `main`. Open a review PR against `main`
  and wait for owner approval before merging. Do not push changes directly to `main`.
- For issue work, check the acceptance criteria, link the PR, and update the issue checklist
  as milestones land. Include desktop and mobile screenshots for visual changes.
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
- Only main may deploy.
