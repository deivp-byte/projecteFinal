import { expect, test } from '@playwright/test';

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Què falta a casa?' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Llista' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Cerca' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Historial' })).toBeVisible();
});

test('afegeix un producte i el mostra a l’historial', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Producte' }).fill('Pomes');
  await page.getByRole('button', { name: 'Afegeix producte' }).click();
  await expect(page.getByText('Pomes', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Marca Pomes com a comprat' }).click();
  await page.getByRole('tab', { name: 'Historial' }).click();
  await expect(page.getByText('Pomes', { exact: true })).toBeVisible();
});

test('mostra l’estat sense connexió i manté la llista local disponible', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.locator('.estat-connexio').first()).toContainText('Connexió de xarxa disponible');

  await page.getByRole('textbox', { name: 'Producte' }).fill('Pomes');
  await page.getByRole('button', { name: 'Afegeix producte' }).click();
  await expect(page.getByText('Pomes', { exact: true })).toBeVisible();

  await context.setOffline(true);
  await expect(page.locator('.estat-connexio').first()).toContainText('Sense connexió de xarxa');

  await page.getByRole('textbox', { name: 'Producte' }).fill('Arròs');
  await page.getByRole('button', { name: 'Afegeix producte' }).click();
  await expect(page.getByText('Arròs', { exact: true })).toBeVisible();

  await page.getByRole('tab', { name: 'Cerca' }).click();
  await expect(page.getByText(/La cerca necessita Internet\./)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cerca' })).toBeDisabled();

  await context.setOffline(false);
  await expect(page.locator('.estat-connexio').first()).toContainText('Connexió de xarxa disponible');
});
