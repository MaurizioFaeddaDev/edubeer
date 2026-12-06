import { expect, test } from '@playwright/test';

// T-004: official BJCP texts live in their own chunk, fetched only by detail pages.
const isTextsChunk = (url: string) => /\/bjcp-texts-[^/]+\.js$/.test(url);

test('home does not download the official BJCP texts', async ({ page }) => {
  const loaded: string[] = [];
  page.on('request', r => loaded.push(r.url()));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(loaded.filter(isTextsChunk)).toEqual([]);
});

test('style and beer pages load the full official texts on demand', async ({ page }) => {
  await page.goto('/#/stili/3B');
  const style = page.locator('.official-text');
  await expect(style.getByRole('heading', { name: 'Aroma', level: 3 })).toBeVisible();
  await expect(style.getByText('Medium to medium-high bready-rich malt', { exact: false })).toBeVisible();
  await expect(style.getByRole('heading', { name: 'Ingredienti tipici', level: 3 })).toBeVisible();

  await page.goto('/#/b/bud-light');
  const beer = page.locator('.prose');
  await expect(beer.getByRole('heading', { name: 'Aroma', level: 3 })).toBeVisible();
  await expect(beer.getByText('Low malt aroma optional', { exact: false })).toBeVisible();
});
