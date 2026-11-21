import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ADMIN } from '../test-data';

test.describe('Navigation admin', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(ADMIN.email, ADMIN.password);
    await expect(page.getByText('Espace de gestion')).toBeVisible();
  });

  test('page Produits + recherche', async ({ page }) => {
    await page.getByRole('link', { name: 'Produits' }).click();
    const recherche = page.getByRole('textbox', { name: /Rechercher par nom, marque/ });
    await recherche.fill('testing');
    await expect(recherche).toHaveValue('testing');
  });

  test('page Catégories + actualiser', async ({ page }) => {
    await page.getByRole('link', { name: 'Catégories' }).click();
    await expect(page).toHaveURL(/\/admin\/categories/);
    await expect(page.getByText('ADMINISTRATION / CATÉGORIES')).toBeVisible();
    await page.getByRole('button', { name: 'Actualiser' }).click();
  });
});