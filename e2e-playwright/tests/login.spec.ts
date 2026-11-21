import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ADMIN } from '../test-data';

test.describe('Authentification admin', () => {
  test('login valide → espace de gestion', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(ADMIN.email, ADMIN.password);
    await expect(page.getByText('Espace de gestion')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  });

  test('mot de passe incorrect → reste sur la page de login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(ADMIN.email, 'mauvais-mot-de-passe');
    await login.expectStillOnLogin();
  });

  test('accès admin sans connexion → redirection vers login', async ({ page }) => {
    await page.goto('/admin/categories');
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});