# Ryan Hailey’s mechanical engineering portfolio

A static Astro site for engineering case studies, project evidence and interactive CAD models.
Run it locally with the latest Node LTS and npm.

    npm ci
    npm run dev

Open the printed URL under `/ME_Portfolio/`. The [ARC Robot Arm case study](./src/content/projects/j65-graphite.mdx)
shows how to connect MDX, project photos, video and assembly models.

## Verify a change

Install Chromium once and after Playwright upgrades with `npx playwright install chromium --only-shell`.

| Scope | Command |
| --- | --- |
| Types and content | `npm run check` |
| One behavior, such as drone playback | `npm test -- -g drone` |
| All release checks | `npm run verify` |

Replace `drone` with any test title fragment. Both test commands build once and start their
own preview server. Full verification audits dependencies, checks Astro and runs the privacy,
résumé and browser tests. High or critical vulnerabilities block release.
CI runs full verification for pull requests and pushes to main. Only main publishes the tested build.

## Repository guide

- [Project records](src/content/projects/AGENTS.md) and [design and media notes](docs/portfolio-review.md)
- [Shared agent instructions](AGENTS.md) and [audit follow-up](docs/repo-audit.md)
- [Approved résumé PDF](public/resume/Ryan_Hailey_CV.pdf) and [replacement procedure](docs/resume-workflow.md)

No private source files are required to build the site. Store personal records and drafts outside this checkout.
Use `npm outdated` and `npm update` for compatible releases. Review breaking upgrades separately and commit the lockfile.
Dependabot checks npm and GitHub Actions weekly.
