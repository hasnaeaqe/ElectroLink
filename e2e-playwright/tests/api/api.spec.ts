import { test, expect } from '@playwright/test';
import { ADMIN } from '../../test-data';

const API = process.env.API_URL ?? 'http://localhost:9090/api';

test.describe('API Auth', () => {
  test('POST /auth/login valide → 200 + token JWT', async ({ request }) => {
    const res = await request.post(`${API}/auth/login`, { data: ADMIN });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.token).toBeTruthy();
    expect(body.email).toBe(ADMIN.email);
    expect(body.role).toBeTruthy();
  });

  test('POST /auth/login incorrect → 401 + message', async ({ request }) => {
    const res = await request.post(`${API}/auth/login`, {
      data: { email: ADMIN.email, password: 'mauvais' },
    });
    expect(res.status()).toBe(401);
    expect(await res.json()).toEqual({ message: 'password ou email incorrect!' });
  });
});

test.describe('API Catégories', () => {
  test('GET /categories → 200 + liste', async ({ request }) => {
    const res = await request.get(`${API}/categories`);
    expect(res.status()).toBe(200);
    const categories = await res.json();
    expect(Array.isArray(categories)).toBeTruthy();
    expect(categories.length).toBeGreaterThan(0);
  });

  test('GET /categories/{id} inexistant → erreur', async ({ request }) => {
    const res = await request.get(`${API}/categories/999999`);
    expect(res.ok()).toBeFalsy();
  });
});

test.describe('API Produits', () => {
  test('GET /products → 200 + liste', async ({ request }) => {
    const res = await request.get(`${API}/products`);
    expect(res.status()).toBe(200);
    expect(Array.isArray(await res.json())).toBeTruthy();
  });

  test('GET /products/search?name=… → résultats filtrés', async ({ request }) => {
    const res = await request.get(`${API}/products/search`, { params: { name: 'test' } });
    expect(res.status()).toBe(200);
    const produits = await res.json();
    for (const p of produits) {
      expect(p.name.toLowerCase()).toContain('test');
    }
  });

  test("GET /products/price → prix dans l'intervalle", async ({ request }) => {
    const res = await request.get(`${API}/products/price`, {
      params: { lowPrice: 100, highPrice: 5000 },
    });
    expect(res.status()).toBe(200);
    for (const p of await res.json()) {
      expect(Number(p.price)).toBeGreaterThanOrEqual(100);
      expect(Number(p.price)).toBeLessThanOrEqual(5000);
    }
  });
});

test.describe('API Catégories – CRUD admin', () => {
  test('créer → lire → modifier → supprimer une catégorie', async ({ request }) => {
    // 1. Login → token JWT
    const login = await request.post(`${API}/auth/login`, { data: ADMIN });
    const { token } = await login.json();
    const headers = { Authorization: `Bearer ${token}` };

    // 2. Création
    const nom = `Playwright-${Date.now()}`;
    const created = await request.post(`${API}/categories`, {
      headers,
      data: { name: nom, description: 'Catégorie créée par un test automatisé' },
    });
    expect(created.status()).toBe(201);
    const categorie = await created.json();
    expect(categorie.name).toBe(nom);

    // 3. Lecture
    const lue = await request.get(`${API}/categories/${categorie.id}`);
    expect(lue.status()).toBe(200);

    // 4. Modification
    const modifiee = await request.put(`${API}/categories/${categorie.id}`, {
      headers,
      data: { name: `${nom}-modifiée`, description: 'Description modifiée' },
    });
    expect(modifiee.status()).toBe(200);
    expect((await modifiee.json()).name).toBe(`${nom}-modifiée`);

    // 5. Suppression (nettoyage)
    const supprimee = await request.delete(`${API}/categories/${categorie.id}`, { headers });
    expect(supprimee.ok()).toBeTruthy();

    // 6. Vérification : la catégorie n'existe plus
    const apres = await request.get(`${API}/categories/${categorie.id}`);
    expect(apres.ok()).toBeFalsy();
  });
});
