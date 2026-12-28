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
      if (route === '/creator/' && (width === 1440 || width === 390)) {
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
        if (img.closest('.gate')) return !img.naturalWidth || !img.closest('[aria-hidden=true]');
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
        await page.screenshot({ path: screenshotDir + '/viewport-' + (route === '/' ? 'entrance' : route.replace(/^\/|\/$/g, '').replaceAll('/', '-')) + '-' + width + '.png', animations: 'disabled' });
      }
      await page.screenshot({ path: screenshotDir + '/' + (route === '/' ? 'entrance' : route.replace(/^\/|\/$/g, '').replaceAll('/', '-')) + '-' + width + '.png', fullPage: true, animations: 'disabled' });
      expect(errors).toEqual([]);
    });
  }
}

test('Home rail opens viewer, keyboard changes ads and closes, back restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/creator/');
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
  await dialog.getByRole('button', { name: '1:1', exact: true }).click();
  await expect(dialog.getByRole('button', { name: '1:1', exact: true })).toHaveAttribute('aria-pressed', 'true');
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
  await page.goto('/creator/#ad=truce-2');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/creator\/$/);
});

test('Rail supports mouse dragging without opening an ad', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/creator/');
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
  await page.goto('/creator/');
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
  await page.goto('/creator/#ad=truce-1');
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
  await page.goto('/creator/');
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
  await calm.goto('/creator/');
  await calm.locator('.motion-row').evaluate(node => node.scrollIntoView({ block: 'center' }));
  await calm.waitForTimeout(800);
  expect(await calm.locator('.motion-row video').evaluateAll(all => all.every(node => (node as HTMLVideoElement).paused))).toBe(true);
  await calm.close();
});

test('Entrance leads to both rooms, old ad links still open the ad', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /^Creator/ }).click();
  await expect(page).toHaveURL('/creator/');
  await page.getByRole('link', { name: 'Developer', exact: true }).click();
  await expect(page).toHaveURL('/developer/');
  await expect(page.getByRole('link', { name: 'Developer', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: 'Oleksandr Hoian' }).first().click();
  await expect(page).toHaveURL('/');
  await page.getByRole('link', { name: /^Developer/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/developer/');
  await page.goto('/#ad=kiln-2');
  await expect(page).toHaveURL('/creator/#ad=kiln-2');
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('Developer demos apply their rules', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/developer/');

  const copy = page.getByRole('button', { name: /Drag this headline/ });
  const status = page.locator('#safe-status');
  await expect(status).toContainText('All copy is inside');
  await copy.focus();
  await copy.press('ArrowUp');
  await expect(status).toContainText('Not saved');
  await copy.press('ArrowDown');
  await expect(status).toContainText('All copy is inside');
  const box = (await copy.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + 420, { steps: 8 });
  await page.mouse.up();
  await expect(status).toContainText('Not saved');

  const audit = page.getByRole('region', { name: 'AdPilot' });
  await expect(audit.getByRole('listitem')).toHaveCount(3);
  await expect(audit.locator('.audit-report')).toHaveText('Report: 1 approved, 0 rejected, 2 waiting for a person.');
  await audit.getByRole('group', { name: 'Decision on: High cost per acquisition' }).getByRole('button', { name: 'Reject' }).click();
  await expect(audit.locator('.audit-report')).toHaveText('Report: 1 approved, 1 rejected, 1 waiting for a person.');
  await audit.getByRole('slider', { name: 'Conversions' }).fill('0');
  await expect(audit.getByRole('heading', { name: 'Spend without conversions' })).toBeVisible();
  await audit.getByRole('slider', { name: 'Conversions' }).fill('60');
  await audit.getByRole('slider', { name: 'Clicks' }).fill('400');
  await expect(audit.getByRole('heading', { name: 'Nothing to stop here' })).toBeVisible();

  const score = page.getByRole('region', { name: 'Product Trend Intelligence' });
  await expect(score.getByLabel('Score', { exact: true })).toHaveText('77');
  await score.getByRole('button', { name: 'Trend data unavailable' }).click();
  await expect(score.getByLabel('Score', { exact: true })).toHaveText('48');

  const sources = page.getByRole('region', { name: 'SynchroneV' });
  await expect(sources.getByText('No source, dropped')).toHaveCount(2);
  await sources.getByRole('button', { name: 'Take the sources away' }).click();
  await expect(sources.getByText('The model is not called.')).toBeVisible();
  await expect(page.getByRole('region', { name: 'AI Training Platform' }).getByText('70 of 100')).toBeVisible();
  const rows = await page.locator('.leads li').evaluateAll(all => all.map(row => [row.querySelector('b')!.textContent!, row.getBoundingClientRect().top] as const).sort((a, b) => a[1] - b[1]));
  expect(rows.map(row => row[0])).toEqual(['Brask Toys', 'Kestrel Optics', 'Petal & Rye', 'Northline Freight', 'Hallow Pines']);
  for (let i = 1; i < rows.length; i++) expect(rows[i][1] - rows[i - 1][1]).toBeCloseTo(76, 0);
});

test('Demos play once in view and end on the finished result', async ({ page }) => {
  await page.goto('/developer/');
  await expect(page.locator('#safe-status')).toContainText('Not saved');
  await expect(page.locator('#safe-status')).toContainText('All copy is inside');
  const sources = page.locator('.grounding');
  await sources.scrollIntoViewIfNeeded();
  await expect(sources.getByText('No source, dropped')).toHaveCount(2);
  await sources.getByRole('button', { name: 'Run the check again' }).click();
  await expect(sources.getByText('Checking')).not.toHaveCount(0);
  await expect(sources.getByText('No source, dropped')).toHaveCount(2);
});

test('Cartoons play with sound on request', async ({ page }) => {
  await page.goto('/creator/');
  const films = page.locator('.cartoon video');
  await expect(films).toHaveCount(2);
  for (const film of await films.all()) {
    await film.scrollIntoViewIfNeeded();
    expect(await film.evaluate(node => (node as HTMLVideoElement).paused)).toBe(true);
    const info = await film.evaluate(async node => { const video = node as HTMLVideoElement; await video.play().catch(() => { video.muted = true; return video.play(); }); await new Promise(done => setTimeout(done, 700)); video.pause(); return { seconds: video.duration, at: video.currentTime, width: video.videoWidth, error: video.error?.message }; });
    expect(info.error).toBeUndefined();
    expect(info.at).toBeGreaterThan(0.1);
    expect(info.width).toBe(720);
    expect(info.seconds).toBeGreaterThanOrEqual(30);
    expect(info.seconds).toBeLessThanOrEqual(60);
  }
});

test('A demo starts even when the visitor scrolls to it straight after load', async ({ page }) => {
  for (const [name, finished] of [['.session', '70 of 100'], ['.grounding', 'No source, dropped'], ['.leads', 'Out']]) {
    await page.goto('/developer/');
    const demo = page.locator(name);
    await demo.evaluate(node => node.scrollIntoView({ block: 'center' }));
    await expect(demo.getByText(finished, { exact: true }).first()).toBeVisible({ timeout: 15_000 });
  }
});

test('A video still plays when the browser cannot stream it', async ({ page }) => {
  // Safari refuses a server without byte ranges. Here the player's own requests fail and only the fallback gets the file.
  await page.route('**/*.mp4', route => route.request().resourceType() === 'media' ? route.abort() : route.continue());
  await page.goto('/creator/');
  for (const video of [page.locator('.motion-row video').first(), page.locator('.cartoon video').first()]) {
    await video.scrollIntoViewIfNeeded();
    await video.evaluate(node => { (node as HTMLVideoElement).play().catch(() => undefined); });
    await expect.poll(() => video.evaluate(node => (node as HTMLVideoElement).src.startsWith('blob:') && (node as HTMLVideoElement).readyState >= 2), { timeout: 20_000 }).toBe(true);
  }
});
