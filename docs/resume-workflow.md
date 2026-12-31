# Private résumé workflow

Use this workflow only for a requested career task. Site builds have no dependency on these files.
The owner's private folder is a sibling named `ME_Portfolio-private` outside the checkout.
If unavailable, flag missing sources and avoid inventing facts.

## Sources and precedence

| Record | Purpose |
| --- | --- |
| Public `src/content/projects/*.mdx` | Detailed project work, decisions, contributions and evidence |
| Private `career.yaml` | Identity, contact, education, employment, certifications, target roles and confidentiality |
| Private `project-highlights.yaml` | Candidate bullets grouped by project slug |
| Private `resume/Ryan_Hailey_CV.yaml` | Selected content and RenderCV formatting |
| Private `resume/Ryan_Hailey_CV.pdf` | Working render, which may include unapproved edits |
| Public `public/resume/Ryan_Hailey_CV.pdf` | Last approved one-page snapshot |

Record facts at their source. Keep full project narratives in MDX and career-only facts private.
The résumé repeats selected facts so it can stand alone. There is no automatic synchronization.
Use YYYY-MM when the month is known and `present` for ongoing work.

## Prepare a candidate

1. Read the private career record and relevant project MDX before tailoring a résumé, cover letter or interview material.
2. Verify claims against the appropriate sources. Flag conflicting information for Ryan.
   Distinguish personal work from team results. Preserve confidentiality and never infer restricted employer details.
3. Select relevant, supported bullets. Keep the remaining candidates private.
4. Edit the private RenderCV YAML first. Preserve the design and one-page length unless Ryan requests a change.
5. Render in the private folder. Inspect the page visually, verify page count and review all disclosed details with Ryan.
6. Only after approval, copy the exact approved PDF to the public path. Record its SHA-256 in `tests/public-assets.spec.ts` and run `npm run verify`.
   Keep drafts, render output, screenshots and source records outside Git and the deployment.
