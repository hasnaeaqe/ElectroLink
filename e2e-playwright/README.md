# Tests E2E et API – Playwright

Tests automatisés de l'application ElectroLink avec **Playwright (TypeScript)**.

## Contenu
- **Tests UI** (Page Object Model) : authentification admin, contrôle d'accès, navigation, recherche
- **Tests API** : authentification JWT, catégories, produits, recherche, filtre par prix
- **CRUD complet** d'une catégorie avec token JWT (création → lecture → modification → suppression)

## Lancer les tests
```bash
npm install
npx playwright install chromium
npx playwright test            # tous les tests
npx playwright test --ui       # mode visuel
npx playwright show-report     # rapport HTML
```
> L'application (front `5173` + API `9090`) doit être démarrée.