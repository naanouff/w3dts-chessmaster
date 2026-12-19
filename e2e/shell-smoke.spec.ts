/**
 * @file shell-smoke.spec.ts
 * @project w3dts
 * @description Web shell smoke without WebGPU (`?e2eShell=1`).
 */
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const version = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json'), 'utf8')
).version as string;

async function waitHome(page: import('@playwright/test').Page): Promise<void> {
  await page.goto('/?e2eShell=1');
  await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'accueil', { timeout: 30_000 });
  await expect(page.getByRole('button', { name: 'Jouer' })).toBeVisible();
}

test.describe('web shell smoke', () => {
  test('home, about version, graphics preset, cpu game, learn, language', async ({ page }) => {
    await waitHome(page);

    await page.getByRole('button', { name: 'À propos' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'propos');
    await expect(page.locator('.about-version')).toHaveText(version);
    await page.getByRole('button', { name: 'Fermer' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'accueil');

    await page.getByRole('button', { name: 'Options' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'options');
    await page.getByRole('button', { name: 'Équilibré' }).click();
    await page.getByRole('button', { name: 'Fermer' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'accueil');

    await page.getByRole('button', { name: 'Jouer' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'modes');
    await page.getByRole('button', { name: /Contre/ }).click();
    await page.getByRole('button', { name: 'Commencer' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'partie');

    await page.getByRole('button', { name: 'Pause' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'pause');
    await page.getByRole('button', { name: /accueil/i }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'accueil');

    await page.getByRole('button', { name: 'Jouer' }).click();
    await page.getByRole('button', { name: /Apprendre/ }).click();
    await page.getByRole('button', { name: 'Commencer' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'partie');
    await page.getByRole('button', { name: 'Pause' }).click();
    await page.getByRole('button', { name: /accueil/i }).click();

    await page.getByRole('button', { name: 'Paramètres' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'parametres');
    await page.getByRole('button', { name: 'English' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(page.locator('.shell')).toHaveAttribute('data-screen', 'accueil');
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
  });
});
