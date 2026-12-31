import { expect, test } from '@playwright/test';
import { svgoOptimizer } from 'astro/config';

// The portfolio currently has no imported SVG files, so a site build alone
// cannot catch incompatibilities between SVGO and its selector dependencies.
test('Astro inlines an SVG style only on the matching element', async ({ page }) => {
  const optimizer = svgoOptimizer({ plugins: ['inlineStyles'] });
  const svg = await optimizer.optimize(
    '<svg><style>g > .gear { fill: gold }</style>' +
      '<g><circle class="gear" r="5"/></g><circle class="gear" r="3"/></svg>',
    'drive.svg',
  );
  await page.setContent(svg);
  await expect(page.locator('style')).toHaveCount(0);
  await expect(page.locator('g > circle')).toHaveCSS('fill', 'rgb(255, 215, 0)');
  await expect(page.locator('svg > circle')).toHaveCSS('fill', 'rgb(0, 0, 0)');
});
