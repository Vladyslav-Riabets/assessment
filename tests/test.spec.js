import { test, expect } from '@playwright/test';
import { toSeconds } from '../utils/toSeconds.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should check search functionality', async ({ page }) => {
  await page.getByLabel('Search').fill('summer breeze');

  const trackList = page.locator('#tracklist .MuiGrid-container');
  const trackName = trackList.first().locator('.MuiGrid-grid-xs-4 p');

  await expect(trackList).toHaveCount(1);
  await expect(trackName).toHaveText('Summer Breeze');
});

test('should check add track using "+" button', async ({ page }) => {
  const trackList = page
    .locator('#tracklist .MuiGrid-container')
    .filter({ hasText: 'Summer Breeze' });
  const playList = page.locator('#playlist .MuiGrid-container');
  const trackName = playList.first().locator('.MuiGrid-grid-xs-4 p');

  await trackList.locator('button:has-text("+")').click();

  await expect(playList).toHaveCount(1);
  await expect(trackName).toHaveText('Summer Breeze');
});

test('should verify total duration of the playlist in seconds', async ({
  page,
}) => {
  const trackList = page
    .locator('#tracklist .MuiGrid-container')
    .filter({ hasText: 'Summer Breeze' });

  await trackList.locator('button:has-text("+")').click();

  const durations = await page
    .locator('#playlist .MuiGrid-grid-xs-2 p')
    .allTextContents();
  const calcDuration = durations
    .map((d) => toSeconds(d.trim()))
    .reduce((sum, value) => sum + value, 0);
  const totalDuration = Number(
    await page.locator('#playlist-duration').textContent()
  );

  expect(totalDuration).toBe(calcDuration);
});
