import { expect, test, type Page } from '@playwright/test';

// Keep published URLs independent of future filename or title edits.
const published = [
  'air-cushion-suspension-analysis',
  'autobalancing-platform',
  'autonomous-ugv',
  'autonomouse-autorotation-drone-3dpac',
  'bottle-service',
  'j65-graphite',
  'robot-wheel-cover',
  'suspension-system-estimation',
  'thermal-conduction-modeling',
  'this-website',
];

async function checkRoute(page: Page, url: string) {
  await test.step(url, async () => {
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    const title = page.getByRole('heading', { level: 1 });
    await expect(title).toBeVisible();
    await expect(title).toHaveText(/\S/);
    await expect(page.getByRole('link', { name: 'Résumé', exact: true }))
      .toHaveAttribute('href', '/ME_Portfolio/resume/Ryan_Hailey_CV.pdf');

    const issues = await page.evaluate(async () => {
      // Exercise lazy images below the fold and hidden CAD fallbacks too.
      const images = [...document.images];
      const decoded = await Promise.allSettled(images.map((image) => {
        image.loading = 'eager';
        return image.decode();
      }));
      await document.fonts.ready;
      const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
      const missing = [...document.links].filter((link) =>
        link.hash && link.origin === location.origin && link.pathname === location.pathname &&
        !document.getElementById(decodeURIComponent(link.hash.slice(1))),
      );
      return {
        brokenImages: images
          .filter((img, i) => decoded[i].status === 'rejected' || !img.naturalWidth)
          .map((img) => img.currentSrc || img.src),
        duplicateIds: ids.filter((id, index) => ids.indexOf(id) !== index),
        missingAnchors: missing.map((link) => link.hash),
        overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
      };
    });
    expect.soft(issues, url).toEqual({
      brokenImages: [], duplicateIds: [], missingAnchors: [], overflow: 0,
    });
  });
}

for (const width of [375, 1360]) {
  test(`published portfolio routes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await checkRoute(page, './');
    await checkRoute(page, 'projects/');
    const archive = page.url();
    const links = await page.getByRole('main').locator('a[href]').evaluateAll((anchors) =>
      anchors.map((a) => (a as HTMLAnchorElement).href),
    );
    const projects = new Set(links.filter((href) => href.startsWith(archive) && href !== archive));
    expect([...projects]).toEqual(expect.arrayContaining(published.map((slug) => archive + slug + '/')));
    for (const url of projects) await checkRoute(page, url);
  });
}
