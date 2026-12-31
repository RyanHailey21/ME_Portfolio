import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const pdf = 'resume/Ryan_Hailey_CV.pdf';
// Owner-approved one-page RenderCV snapshot from 2026-09-18.
const approved = '38f60530215cc58497ba560b664986ba1cb12b810a42a1f34683b2206c52a7fb';

test('private source files stay outside Git and site output', () => {
  const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0');
  const privatePath = /(^|\/)(?:career\.ya?ml|project-highlights\.ya?ml|Ryan_Hailey_CV\.ya?ml|\.env(?:\..*)?|settings\.local\.json|(?:secrets|private|rendercv_output)\/.*)$/i;
  const rejected = tracked.filter((path) =>
    path !== 'public/' + pdf && path !== '.env.example' &&
    (privatePath.test(path) || /^(?:public\/)?resume\/|\.pdf$/i.test(path)),
  );
  expect(rejected).toEqual([]);
  const output = readdirSync('dist', { recursive: true, encoding: 'utf8' })
    .map((path) => path.replaceAll('\\', '/'));
  expect(output.filter((file) => privatePath.test(file) || /^resume\/|\.(?:pdf|ya?ml)$/i.test(file)))
    .toEqual([pdf]);
});

test('the navigation downloads the approved résumé under the Pages base path', async ({ page, request }) => {
  await page.goto('./');
  const link = page.getByRole('link', { name: 'Résumé', exact: true });
  await expect(link).toHaveAttribute('href', '/ME_Portfolio/' + pdf);
  const response = await request.get(pdf);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect(createHash('sha256').update(await response.body()).digest('hex')).toBe(approved);
});
