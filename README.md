# Ryan Hailey’s mechanical engineering portfolio

A static Astro site for engineering case studies, project evidence and interactive CAD models.
Run it locally with the latest Node LTS and npm.

    npm ci
    npm run dev

Open the printed URL under `/ME_Portfolio/`. The [J65 case study](./src/content/projects/j65-graphite.mdx)
shows how to connect MDX, project photos, video and assembly models.

## Verify a change

    npx playwright install chromium --only-shell
    npm audit
    npm run verify
    npm run preview

Install the browser once and after Playwright upgrades. Verification checks Astro, builds the site,
checks for private files and runs Chromium against production output. Pull requests validate changes.
Only main can publish through the Pages workflow.

## Repository guide

- [Project records](src/content/projects/AGENTS.md) and [design and media notes](docs/portfolio-review.md)
- [Shared agent instructions](AGENTS.md) and [audit follow-up](docs/repo-audit.md)
- [Approved résumé PDF](public/resume/Ryan_Hailey_CV.pdf) and [replacement procedure](docs/resume-workflow.md)

No private source files are required to build the site. Store personal records and drafts outside this checkout.
Use `npm outdated` and `npm update` for compatible releases. Review breaking upgrades separately and commit the lockfile.
Dependabot checks npm and GitHub Actions weekly.
