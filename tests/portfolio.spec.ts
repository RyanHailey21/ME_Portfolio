import { test, expect } from '@playwright/test';
import type { ModelViewerElement } from '@google/model-viewer';

const study = 'projects/j65-graphite/';
const drive = '[data-model="cycle"]';

test('visible models rotate independently until handled', async ({ page }) => {
  await page.goto('./');
  const visible = page.locator('model-pairs .pair:not([hidden])');
  await expect(visible.locator('[data-model="arc-reducer"]')).toHaveCount(1);
  await expect(page.locator('model-pairs cad-part[data-ready]')).toHaveCount(2);
  const models = page.locator('model-pairs model-viewer');
  const yaw = (i: number) =>
    models.nth(i).evaluate((el: ModelViewerElement) => el.turntableRotation);
  await expect.poll(() => yaw(0)).toBeGreaterThan(0);
  await models.first().click();
  await expect(models.first()).toHaveJSProperty('autoRotate', false);
  const stopped = await yaw(0);
  const other = await yaw(1);
  await expect.poll(() => yaw(1)).toBeGreaterThan(other + 0.03);
  expect(await yaw(0)).toBe(stopped);
  await page.getByRole('button', { name: 'Next pair of models' }).click();
  await expect(visible.locator('[data-model="arc-planetary"]')).toHaveCount(1);
  await expect(page.locator('model-pairs cad-part[data-ready]:visible')).toHaveCount(2);
});

test('drive runs independently and can be paused and resumed', async ({ page }) => {
  await page.goto(study);
  const part = page.locator(drive);
  await part.scrollIntoViewIfNeeded();
  const model = part.locator('model-viewer');
  const time = () => model.evaluate((el: ModelViewerElement) => el.currentTime);
  await expect(model).toHaveJSProperty('duration', 40);
  await expect.poll(time).toBeGreaterThan(0);
  await part.getByRole('button', { name: 'Pause drive' }).click();
  await expect(model).toHaveJSProperty('paused', true);
  await expect(model).toHaveJSProperty('autoRotate', false);
  const paused = await time();
  await part.getByRole('button', { name: 'Play drive' }).click();
  await expect.poll(time).toBeGreaterThan(paused);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(model).toHaveJSProperty('paused', true);
});

test('reduced motion on mobile starts still and allows explicit play', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(study);
  const part = page.locator(drive);
  await part.scrollIntoViewIfNeeded();
  const model = part.locator('model-viewer');
  await expect(part.getByText('Play drive')).toBeVisible();
  await expect(model).toHaveJSProperty('autoRotate', false);
  await expect(model).toHaveJSProperty('paused', true);
  await part.getByRole('button', { name: 'Play drive' }).click();
  await expect(model).toHaveJSProperty('paused', false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('archive topics come from the project records', async ({ page }) => {
  await page.goto('projects/');
  await page.getByRole('checkbox', { name: 'Robotics', exact: true }).press('Space');
  await expect(page.locator('[data-tags]:visible')).toHaveCount(1);
  await expect(page.getByRole('link', { name: /ARC Robot Arm/ })).toBeVisible();
});

test('CAD has a static image without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto('./');
  await expect(page.locator('.lead .model-cover img')).toBeVisible();
  await expect(page.locator('.lead .model-cover button:visible')).toHaveCount(0);
  await page.goto(study);
  await expect(page.locator('model-pairs [data-model="arc-planetary"] img')).toBeVisible();
  await expect(page.locator(drive + ' img')).toBeVisible();
  await expect(page.locator(drive + ' button:visible')).toHaveCount(0);
  await page.goto('projects/autonomouse-autorotation-drone-3dpac/');
  await expect(page.locator('.model-cover img')).toBeVisible();
  await expect(page.locator('.model-cover button:visible')).toHaveCount(0);
  await page.close();
});

test('the homepage arm moves independently of the camera', async ({ page }) => {
  await page.goto('./');
  const arm = page.locator('.model-cover [data-model="arc-planetary"]');
  await arm.scrollIntoViewIfNeeded();
  const model = arm.locator('model-viewer');
  const time = () => model.evaluate((el: ModelViewerElement) => el.currentTime);
  await expect(model).toHaveJSProperty('duration', 17);
  await expect.poll(time).toBeGreaterThan(0);
  await model.click();
  await expect(model).toHaveJSProperty('autoRotate', false);
  await expect(model).toHaveJSProperty('paused', false);
  await arm.getByRole('button', { name: 'Pause arm' }).click();
  await expect(model).toHaveJSProperty('paused', true);
  const paused = await time();
  await arm.getByRole('button', { name: 'Play arm' }).click();
  await expect.poll(time).not.toBe(paused);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(model).toHaveJSProperty('paused', true);
  await page.getByRole('link', { name: 'ARC Robot Arm', exact: true }).click();
  await expect(page).toHaveURL(/j65-graphite\/$/);
});

test('the drone loads on scroll and can be inspected on its project page', async ({ page }) => {
  await page.goto('./');
  const drone = page.locator('.model-cover [data-model="drone"]');
  const model = drone.locator('model-viewer');
  const rotors = page.getByRole('button', { name: 'Pause rotors' });
  const time = () => model.evaluate((el: ModelViewerElement) => el.currentTime);
  await drone.scrollIntoViewIfNeeded();
  await expect(model).toHaveJSProperty('loaded', true);
  await expect(model).toBeInViewport();
  await expect(rotors).toBeVisible();
  await expect.poll(time).toBeGreaterThan(0);
  await rotors.click();
  await expect(model).toHaveJSProperty('paused', true);
  const paused = await time();
  await page.getByRole('button', { name: 'Play rotors' }).click();
  await expect.poll(time).not.toBe(paused);
  await page.getByRole('link', { name: 'Autorotation Recovery Drone', exact: true }).click();
  await expect(page).toHaveURL(/autonomouse-autorotation-drone-3dpac\/$/);
  await expect(model).toHaveJSProperty('loaded', true);
  await expect(model).toHaveJSProperty('autoRotate', true);
  await expect(model).toHaveJSProperty('duration', 8);
  await model.click();
  await expect(model).toHaveJSProperty('autoRotate', false);
  await expect(model).toHaveJSProperty('paused', false);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(model).toHaveJSProperty('paused', true);
  await page.reload();
  await page.getByRole('button', { name: 'Play rotors' }).click();
  await expect(model).toHaveJSProperty('paused', false);
  await expect(model).toHaveJSProperty('autoRotate', false);
});
