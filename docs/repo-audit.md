# Portfolio repository audit

## Release checks

The site compiles from public project MDX, a minimal public profile and approved assets.
The private career record, RenderCV sources, working renders and candidate bullets live outside the checkout.
The history rewrite removed tracked private inputs from the public branch. Existing clones should be replaced
with fresh checkouts to avoid reintroducing the old history. Keep local work separately before switching.

- The approved résumé is the only public PDF. Tests verify the download path and approved SHA-256,
  reject private filenames in Git and inspect the production output.
- Pull requests run a clean install, dependency audit, Astro checks, production build and Chromium tests.
  Only main can publish the checked artifact. Deployment permissions are scoped to the Pages job.
- Browser tests cover all ten project URLs, narrow and wide layouts, images, keyboard filters, reduced
  motion, model rotation and drive playback. Static illustrations remain when scripts are disabled.
- Colors, type, spacing and media styling live in [global.css](../src/styles/global.css).
  Article and assembly layouts reference the shared variables. See [design and media notes](portfolio-review.md).
- The four older clips use H.264 with native controls and posters. Check playback on physical mobile devices
  when changing encoding. Keep model-viewer lazy-loaded. Its bundle still triggers a Vite size warning.
- The ARC bench videos show separate prototypes. Identify the hardware revision before using a clip as evidence for a specific assembly.

## Agent setup

[AGENTS.md](../AGENTS.md) is the shared entry point. Claude and Gemini import it. Project editing
guidance lives next to MDX, and the collection loader selects only MDX files. Copilot links to the same rules.
The opt-in résumé skills reference one [workflow](resume-workflow.md).
Parallel editors can use separate worktrees without copying private records or local tool preferences.

The local shell allowlist was removed. Shared Claude settings restrict secret file reads and request
confirmation on pushes and PDF edits. Its repository reviewer has only read and search tools.
The Codex project configuration filters credential variables from shell commands. Sandbox and model selection
remain local. These settings supplement the repository and build checks.

## Dependency follow-up

**Resolved on this branch.** A clean installation now reports zero npm findings. Six affected packages appeared in the original audit because npm propagated findings through the dependency tree. The nine underlying advisory records cover two packages. The [css-what fixes](https://github.com/fb55/css-what/releases/tag/v8.1.0) shipped in 8.1.0 and the [domutils fixes](https://github.com/fb55/domutils/releases/tag/v4.1.0) shipped in 4.1.0.

Astro uses SVGO for SVG optimization. The current SVGO release asks for older major versions of its selector packages, so a normal compatible update could not reach both fixes. The forced npm fix proposed downgrading Astro and MDX. Instead, two [scoped npm overrides](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#overrides) apply to SVGO's old requests only.

| Package | Previous installation | Tested installation | How it updates |
| --- | --- | --- | --- |
| css-select | 6.0.0 | 7.0.0 | Under SVGO, requests for `^6` use `^7.0.0`. |
| css-what | 7.0.0 | 8.1.0 | Under SVGO, requests for `^7` use `^8.1.0`. |
| domutils | 3.2.2 | 4.1.2 | Resolved through css-select without an additional override. |

The ranges cross the major versions tested by SVGO upstream. The local comparison used the [SVGO release fixtures](https://github.com/svg/svgo/tree/v4.1.0/test/plugins). All 375 fixtures passed their configured plugin checks before and after the change. A second comparison using the default preset produced 373 identical outputs and the same two pre-existing errors on both installations. The site has no standalone SVG imports, so `tests/svg-optimizer.spec.ts` also exercises Astro's optimizer with a child selector.

When SVGO updates its dependencies, remove the `svgo` override block in a trial checkout, refresh the lockfile, and repeat `npm ci`, `npm ls --all` and `npm run verify`. Keep the removal if the dependency tree is clean and the checks pass.

## Update policy

Use the latest compatible stable packages. The npm manifest uses ranges and the lockfile records the tested installation. CI follows the latest Node LTS and the official actions' major-version tags. These tags follow compatible updates and can move. Weekly Dependabot checks surface upgrades for review.

- The MDX integration moved to its latest major with Astro. TypeScript is the remaining direct major upgrade. Wait for `npm view @astrojs/check peerDependencies` to include TypeScript 7, upgrade the pair together, then run the checks in the README.
- The typography plugin still requests an older selector parser. A scoped compatible range selects the patched release. Remove the override when the plugin updates its own dependency.
- Check the shadow-root announcement labels during model-viewer upgrades. The installed implementation creates its template synchronously. Automated accessibility scans on the home and J65 pages did not reproduce the duplicate-landmark warning in the initial audit.

The compressed gearbox clip was sampled at 4,801 times against the CAD pose equations. The largest sampled disc-center deviation was under 0.002 mm and the largest angular deviation was under 0.004 degrees. These values describe interpolation in the display asset only.

## Guidance checked

[OpenAI Codex](https://developers.openai.com/codex/guides/agents-md/), [Anthropic Claude Code](https://code.claude.com/docs/en/memory), [Google Antigravity](https://antigravity.google/docs/rules/) and [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) informed instruction discovery and imports. The [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [Actions security guidance](https://docs.github.com/en/actions/reference/security/secure-use) informed job separation and permissions. The [Astro MDX integration guide](https://docs.astro.build/en/guides/integrations-guide/mdx/) covers the content integration.
