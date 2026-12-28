import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
import { allAds, campaigns, routes, workUrl } from '../src/data';

const widths = [1920, 1440, 768, 390, 360];
const screenshotDir = '.tmp/shots';

for (const width of widths) {
  for (const route of routes) {
    test(route + ' at ' + width, async ({ page, request }) => {
      await page.setViewportSize({ width, height: width <= 390 ? 844 : 900 });
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('requestfailed', req => errors.push(req.url() + ': ' + req.failure()?.errorText));
      page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()); });
      const response = await page.goto(route);
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator('h1')).toHaveCount(1);
      if (route === '/' && (width === 1440 || width === 390)) {
        await expect(page.locator('.rail .ad-button').first()).toBeInViewport();
      }
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) image.loading = 'eager';
        await Promise.all(Array.from(document.images, image => image.decode()));
      });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const broken = await page.locator('img').evaluateAll(images => images.filter(node => {
        const img = node as HTMLImageElement;
        return !img.complete || !img.naturalWidth || !img.alt || !img.srcset || !img.sizes || !img.hasAttribute('width') || !img.hasAttribute('height');
      }).map(node => (node as HTMLImageElement).src));
      expect(broken).toEqual([]);
      expect(await page.locator('link[rel=canonical]').getAttribute('href')).toBe('https://hoian-creative.pages.dev' + route);
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);

      const internal = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href')!))]);
      for (const href of internal) {
        if (href.startsWith('#')) await expect(page.locator(href)).toHaveCount(1);
        else { 
          const target = await request.get(href);
          expect(target.ok(), href).toBeTruthy();
          expect(await target.text()).toContain('href="https://hoian-creative.pages.dev' + href + '"');
        }
      }
      const accessibility = await new AxeBuilder({ page }).analyze();
      expect(accessibility.violations.filter(v => ['serious', 'critical'].includes(v.impact ?? '')).map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) }))).toEqual([]);
      await mkdir(screenshotDir, { recursive: true });
      if (width === 1440 || width === 390) {
        await page.screenshot({ path: screenshotDir + '/viewport-' + (route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replaceAll('/', '-')) + '-' + width + '.png', animations: 'disabled' });
      }
      await page.screenshot({ path: screenshotDir + '/' + (route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replaceAll('/', '-')) + '-' + width + '.png', fullPage: true, animations: 'disabled' });
      expect(errors).toEqual([]);
    });
  }
}

test('Home rail opens viewer, keyboard changes ads and closes, back restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const rail = page.getByRole('region', { name: 'Opening ad rail' });
  const first = rail.getByRole('button').first();
  await expect(first).toBeInViewport();
  await rail.focus();
  await rail.press('ArrowRight');
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await rail.press('ArrowLeft');
  await first.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/#ad=redtip-1$/);
  await expect(dialog.getByRole('button', { name: 'Close viewer' })).toBeFocused();
  await dialog.getByRole('button', { name: '1:1' }).click();
  await expect(dialog.getByRole('button', { name: '1:1' })).toHaveAttribute('aria-pressed', 'true');
  await expect(dialog.locator('img')).toHaveAttribute('src', /redtip-1_1x1/);
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/#ad=redtip-2$/);
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBeTruthy();
  }
  const a11y = await new AxeBuilder({ page }).analyze();
  expect(a11y.violations.filter(v => ['serious', 'critical'].includes(v.impact ?? ''))).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
  await first.click();
  await page.goBack();
  await expect(dialog).toBeHidden();
  await page.goto('/#ad=truce-2');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
});

test('Rail supports mouse dragging without opening an ad', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const rail = page.getByRole('region', { name: 'Opening ad rail' });
  const bounds = (await rail.boundingBox())!;
  await page.mouse.move(bounds.x + 700, bounds.y + 130);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 300, bounds.y + 130, { steps: 10 });
  await page.mouse.up();
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('Filters partition all 24 ads and announce counts', async ({ page }) => {
  await page.goto('/');
  const wall = page.getByTestId('ad-wall');
  const filters = page.getByRole('group', { name: 'Filter ads by angle' });
  await expect(wall.getByRole('button')).toHaveCount(24);
  const names: string[] = [];
  for (const label of ['Problem', 'Product', 'Offer and leads', 'Editorial']) {
    await filters.getByRole('button', { name: label, exact: true }).click();
    const buttons = await wall.getByRole('button').all();
    expect(buttons.length).toBeGreaterThan(0);
    await expect(page.getByRole('status')).toHaveText(buttons.length + ' ads');
    for (const button of buttons) names.push((await button.getAttribute('aria-label'))!);
  }
  expect(names.length).toBe(allAds.length);
  expect(new Set(names).size).toBe(allAds.length);
  await filters.getByRole('button', { name: 'All', exact: true }).click();
  await expect(wall.getByRole('button')).toHaveCount(24);
});

test('Campaign format viewer opens exact selected format and next campaign navigates', async ({ page }) => {
  for (const campaign of campaigns) {
    await page.goto(workUrl(campaign));
    const ad = campaign.ads.find(item => item.formats.length > 1)!;
    const format = ad.formats[1];
    const button = page.locator('.formats .ad-button').first();
    await button.click();
    await expect(page.getByRole('dialog').locator('img')).toHaveAttribute('src', new RegExp(ad.id + '_' + format));
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(button).toBeFocused();
    const next = campaigns[(campaigns.indexOf(campaign) + 1) % campaigns.length];
    // The brand name must stay readable on the band, whichever campaign comes next.
    const [name, band, ground] = await page.locator('.next-campaign').evaluate(element => [getComputedStyle(element.querySelector('.brand-name')!).color, getComputedStyle(element).color, getComputedStyle(element).backgroundColor]);
    expect(name).toBe(band);
    expect(name).not.toBe(ground);
    await page.locator('.next-campaign').click();
    await expect(page).toHaveURL(workUrl(next));
  }
});

test('Touch swipe changes the viewed ad', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto('/#ad=truce-1');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.evaluate(element => {
    const start = new Touch({ identifier: 1, target: element, clientX: 320, clientY: 200 });
    const end = new Touch({ identifier: 1, target: element, clientX: 120, clientY: 200 });
    element.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [start] }));
    element.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [end] }));
  });
  await expect(page).toHaveURL(/#ad=truce-2$/);
  await context.close();
});


test('Motion ads play in view, stop on request and stay still with reduced motion', async ({ page, browser }) => {
  await page.goto('/');
  const row = page.locator('.motion-row');
  const first = row.locator('video').first();
  expect(await first.evaluate(node => (node as HTMLVideoElement).paused)).toBe(true);
  await row.scrollIntoViewIfNeeded();
  await first.evaluate(node => node.scrollIntoView({ block: 'center' }));
  await expect.poll(() => first.evaluate(node => (node as HTMLVideoElement).currentTime), { timeout: 15_000 }).toBeGreaterThan(0.2);
  for (const video of await row.locator('video').all()) expect(await video.evaluate(node => (node as HTMLVideoElement).error)).toBeNull();
  await page.getByRole('button', { name: 'Pause Truce motion ad' }).click();
  expect(await first.evaluate(node => (node as HTMLVideoElement).paused)).toBe(true);
  await expect(page.getByRole('button', { name: 'Play Truce motion ad' })).toBeVisible();

  const calm = await browser.newPage({ reducedMotion: 'reduce', baseURL: 'http://127.0.0.1:4174' });
  await calm.goto('/');
  await calm.locator('.motion-row').evaluate(node => node.scrollIntoView({ block: 'center' }));
  await calm.waitForTimeout(800);
  expect(await calm.locator('.motion-row video').evaluateAll(all => all.every(node => (node as HTMLVideoElement).paused))).toBe(true);
  await calm.close();
});
