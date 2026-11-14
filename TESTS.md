# Rapport de test — ElectroLink

## 1. Informations générales

| Élément | Détail |
|---|---|
| Projet | ElectroLink |
| Description | Plateforme web full-stack de présentation de produits électroniques et d'accessoires tech. Les visiteurs consultent le catalogue, parcourent les catégories, affichent le détail des produits et passent commande via WhatsApp. Un tableau de bord administrateur sécurisé permet de gérer les produits et les catégories. |
| Technologies | Back-end Java Spring Boot, Front-end React, base PostgreSQL |
| Version testée | Commit « docs: add ElectroLink project README » (campagne initiale) ; version corrigée validée par le build Jenkins #33 (14/11/2026) |
| Testeuse | Hasnae Aqajjef |
| Date d'exécution | 04/11/2026 (campagne initiale) · 13/11/2026 (vérification des corrections et régression) · 14/11/2026 (correction de BUG-001, BUG-002, BUG-004 à BUG-006, BUG-008 et BUG-009) |
| Type de campagne | Tests fonctionnels manuels, tests négatifs, tests de sécurité de base et tests d'API avec Postman (approche boîte grise) ; tests de régression API automatisés (Newman + Jenkins) ; tests d'interface automatisés (Selenium) |

## 2. Objectif

Vérifier le bon fonctionnement du catalogue public et du tableau de bord administrateur (authentification, gestion des produits et des catégories), la robustesse face aux données invalides, ainsi que la protection de l'API contre les accès non authentifiés.

## 3. Périmètre

**Inclus**
- Partie publique : affichage du catalogue, recherche, filtrage, fiche détail produit, commande via WhatsApp
- Authentification administrateur (connexion, déconnexion, gestion de session, token)
- Gestion des produits : création, recherche, filtrage, modification, suppression, validations
- Gestion des catégories : création, suppression, validations, doublons, injection de script
- Tests d'API avec Postman : sécurité sans token, login, validation des données avec token (assertions automatisées)

**Non couverts dans cette campagne**
- Tests de performance et de charge
- Compatibilité multi-navigateurs et responsive mobile
- Tests unitaires (JUnit)
- Tests automatisés de l'interface (Selenium) : non couverts lors de la campagne initiale, ajoutés le 13/11/2026 (voir section 11.5)

Remarque : l'application ne comporte pas de gestion des utilisateurs. Seul le compte administrateur a accès au tableau de bord.

## 4. Environnement de test

| Composant | Détail |
|---|---|
| Front-end | http://localhost:5173 |
| Back-end (API) | http://localhost:9090 |
| Navigateur | Google Chrome + DevTools (onglets Network et Application) |
| Base de données | PostgreSQL (vérification directe des données) |
| Outil API | Postman |
| Automatisation | Newman (exécution de la collection Postman en ligne de commande, rapport HTML htmlextra) |
| Intégration continue | Jenkins (pipeline déclenché à chaque push sur GitHub) |
| Conteneurisation | Docker Compose (environnement de test éphémère : PostgreSQL + backend) |
| Tests d'interface | Selenium 4 + JUnit 5 (Java, Maven), Page Object Model, Google Chrome, capture d'écran automatique en cas d'échec |

## 5. Approche de test

- **Tests positifs** : vérification du comportement attendu avec des données valides.
- **Tests négatifs et valeurs limites** : saisie de données invalides (prix négatif, lettres, champs vides, texte très long, doublons, suppression d'une catégorie liée à des produits).
- **Tests de sécurité de base** : accès sans authentification, token falsifié, injection de script (XSS), appels API sans token.
- **Vérification boîte grise** : pour chaque action, contrôle de l'interface, des requêtes et codes HTTP (DevTools), et de l'état réel de la base PostgreSQL.

## 6. Résultats détaillés

### 6.1 Partie publique (catalogue)

| ID | Cas de test | Données | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-PUB-001 | Affichage du catalogue | — | Liste des produits affichée | Liste des produits correctement affichée | ✅ PASS |
| TC-PUB-002 | Recherche d'un produit | Nom d'un produit existant | Redirection vers le catalogue + produit recherché affiché | Redirection vers le catalogue, produit recherché affiché | ✅ PASS |
| TC-PUB-003 | Filtrage du catalogue | Une catégorie sélectionnée | Seuls les produits correspondants sont affichés | Filtrage fonctionnel | ✅ PASS |
| TC-PUB-004 | Affichage de la fiche détail produit | Clic sur un produit du catalogue | Informations du produit affichées (nom, prix, description, image, catégorie) | Conforme au résultat attendu | ✅ PASS |
| TC-PUB-005 | Commande via WhatsApp | Clic sur le bouton de commande depuis la fiche produit | Ouverture de WhatsApp avec un message pré-rempli contenant les informations du produit | Conforme au résultat attendu | ✅ PASS |

### 6.2 Authentification administrateur

| ID | Cas de test | Données | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-AUTH-001 | Connexion avec identifiants valides | Admin valide | 200 + redirection vers le dashboard | 200 + dashboard affiché avec menu Produits / Catégories | ✅ PASS |
| TC-AUTH-002 | Connexion avec identifiants incorrects | Identifiants erronés | 401 + message d'erreur visible | 401 + message « Email ou mot de passe incorrect ! » | ✅ PASS |
| TC-AUTH-003 | Accès à /admin sans être connecté | Aucun token | Redirection vers /admin/login | Redirection vers /admin/login | ✅ PASS |
| TC-AUTH-004 | Session conservée après rechargement (Ctrl+R) | Admin connecté | Dashboard toujours accessible | Reste sur /admin/dashboard, token présent dans le localStorage | ✅ PASS |
| TC-AUTH-005 | Déconnexion | Admin connecté | Token supprimé + redirection login + /admin inaccessible | Token supprimé, redirection vers login, /admin inaccessible | ✅ PASS |
| TC-AUTH-006 | Connexion avec champs vides | Email et mot de passe vides | Message de validation, aucun appel API | Message « Veuillez remplir ce champ », aucune requête réseau | ✅ PASS |
| TC-AUTH-007 | Connexion avec email au format invalide | Email = « abc » | Message de validation, aucun appel API | Message de format d'email, aucune requête réseau | ✅ PASS |
| TC-AUTH-008 | Accès avec token falsifié | adminToken = « abc » puis rechargement | Redirection vers la page de connexion + message | Page blanche, aucune donnée affichée | ❌ FAIL (BUG-003) |

### 6.3 Gestion des produits (admin)

| ID | Cas de test | Données | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-PROD-001 | Création d'un produit valide | Produit valide | 201 + message de succès + visible dans la liste + présent en base | Succès, visible dans la liste et présent en base, mais code **200** | ❌ FAIL (BUG-001) |
| TC-PROD-002 | Recherche de produits | « test » puis « xyz123 » | Filtrage des résultats + message si aucun résultat | Conforme au résultat attendu | ✅ PASS |
| TC-PROD-003 | Filtrage par catégorie | Une catégorie sélectionnée | Seuls les produits de la catégorie sont affichés | Conforme au résultat attendu | ✅ PASS |
| TC-PROD-004 | Modification d'un produit et d'une catégorie | Nouvelles valeurs | 200 + modification visible et en base | Modification visible à l'écran et en base | ✅ PASS |
| TC-PROD-005 | Suppression d'un produit et d'une catégorie vide | Élément existant | Popup de confirmation + suppression en base | Suppression confirmée, élément absent de l'écran et de la base | ✅ PASS |
| TC-PROD-006 | Création avec prix négatif | Prix = -50 | Saisie refusée avec message de validation | Saisie bloquée par le front-end | ✅ PASS |
| TC-PROD-007 | Création avec prix en lettres | Prix = « abc » | Saisie refusée | Impossible de saisir des lettres | ✅ PASS |
| TC-PROD-008 | Création sans catégorie | Aucune catégorie | Message d'obligation | Message « Veuillez sélectionner une catégorie » | ✅ PASS |
| TC-PROD-009 | Création avec nom vide | Nom vide | Saisie refusée | Message de champ obligatoire affiché | ✅ PASS |
| TC-PROD-010 | Création avec nom très long | Nom > 300 caractères | 400 Bad Request + message indiquant la longueur maximale | **403 Forbidden** + message générique « Une erreur est survenue... » | ❌ FAIL (BUG-002) |
| TC-PROD-011 | Création d'un produit en doublon | Nom déjà existant | Refus + message clair | Produit créé une seconde fois, sans erreur ni avertissement | ❌ FAIL (BUG-005) |

### 6.4 Gestion des catégories (admin)

| ID | Cas de test | Données | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-CAT-001 | Création d'une catégorie valide | Nom valide | 201 + succès + présente en base | Succès, visible dans la liste et présente en base, mais code **200** | ❌ FAIL (BUG-001) |
| TC-CAT-002 | Création d'une catégorie en doublon | Nom déjà existant | Refus + message clair | Catégorie créée une seconde fois, sans erreur ni avertissement | ❌ FAIL (BUG-004) |
| TC-CAT-003 | Injection de script (XSS) | `<script>alert(1)</script>` | Script non exécuté, texte échappé | Affiché comme texte brut, aucune alerte exécutée | ✅ PASS |
| TC-CAT-004 | Suppression d'une catégorie contenant des produits | Catégorie id 16 liée à des produits, admin connecté | Refus explicite (ex. 409 Conflict) + message « Cette catégorie contient des produits » | DELETE /api/categories/16 → **403 Forbidden** | ❌ FAIL (BUG-006) |

### 6.5 Sécurité de l'API (Postman, sans token)

| ID | Cas de test | Requête | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-SEC-001 | Lecture des produits sans token | GET /api/products | 200 (catalogue public) | 200, lecture publique autorisée | ✅ PASS |
| TC-SEC-002 | Création d'un produit sans token | POST /api/products | 401/403 + aucune insertion en base | 403, aucune insertion en base | ✅ PASS |
| TC-SEC-003 | Suppression d'un produit sans token | DELETE /api/products/{id} | 401/403 + produit toujours en base | 403, produit toujours présent en base | ✅ PASS |

### 6.6 Tests API automatisés (Postman, avec token)

| ID | Cas de test | Requête | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-API-001 | Login API et récupération du token | POST /api/auth/login | 200 + token JWT + rôle ADMIN | 200, token renvoyé, rôle ADMIN | ✅ PASS |
| TC-API-002 | Création d'un produit avec prix négatif via l'API | POST /api/products, token admin, price = -50 | 400 Bad Request, aucune insertion en base | **200 OK**, produit créé avec un prix négatif | ❌ FAIL (BUG-007) |

Remarque : les résultats des sections 6.1 à 6.6 correspondent à la campagne initiale du 04/11/2026. L'état après corrections est présenté en section 11.

## 7. Synthèse

### 7.1 Par module

| Module | Total | ✅ PASS | ❌ FAIL |
|---|---|---|---|
| Partie publique | 5 | 5 | 0 |
| Authentification | 8 | 7 | 1 |
| Produits | 11 | 8 | 3 |
| Catégories | 4 | 1 | 3 |
| Sécurité API | 3 | 3 | 0 |
| API automatisée (Postman) | 2 | 1 | 1 |
| **Total** | **33** | **25** | **8** |

### 7.2 Indicateurs

- Cas de test exécutés : 33 / 33
- Taux de réussite : **76 %** (25 / 33)
- Anomalies distinctes détectées : **7** (0 bloquante, 0 critique, 4 majeures, 3 mineures)

Remarque : 8 cas de test ont échoué pour 7 anomalies, car BUG-001 est à l'origine de deux échecs (TC-PROD-001 et TC-CAT-001). L'ensemble des anomalies concerne l'espace d'administration : la partie publique ne présente aucun défaut.

## 8. Anomalies détectées

| ID | Titre | Cas de test | Sévérité | Priorité | Statut |
|---|---|---|---|---|---|
| BUG-001 | [Produits / Catégories] Les API de création renvoient 200 au lieu de 201 | TC-PROD-001, TC-CAT-001 | Mineure | Basse | Corrigé et vérifié |
| BUG-002 | [Produits] Un nom de plus de 300 caractères renvoie 403 Forbidden et un message générique au lieu d'une erreur de validation | TC-PROD-010 | Majeure | Moyenne | Corrigé et vérifié |
| BUG-003 | [Authentification] Un token invalide affiche une page blanche au lieu de rediriger vers la connexion | TC-AUTH-008 | Majeure | Moyenne | En cours |
| BUG-004 | [Catégories] Il est possible de créer deux catégories portant le même nom | TC-CAT-002, TC-CAT-006 | Mineure | Moyenne | Corrigé et vérifié |
| BUG-005 | [Produits] Il est possible de créer deux produits portant le même nom | TC-PROD-011 | Mineure | Basse | Corrigé et vérifié |
| BUG-006 | [Catégories] La suppression d'une catégorie contenant des produits renvoie 403 Forbidden au lieu d'un refus explicite | TC-CAT-004 | Majeure | Moyenne | Corrigé et vérifié |
| BUG-007 | [Produits] L'API accepte un prix négatif : aucune validation côté back-end | TC-API-002 | Majeure | Haute | Corrigé et vérifié |
| BUG-008 | [Produits / Catégories] Une ressource inexistante renvoie 403 Forbidden au lieu de 404 Not Found | TC-PROD-012, TC-PROD-013, TC-PROD-014, TC-CAT-005 | Majeure | Moyenne | Corrigé et vérifié |
| BUG-009 | [Sécurité] L'identifiant et le mot de passe administrateur sont affichés en clair dans les logs du backend | TC-SEC-004 | Majeure | Haute | Corrigé et vérifié |

### Détail des anomalies

**BUG-001 — Code HTTP incorrect à la création d'un produit ou d'une catégorie**
- Étapes : se connecter → Produits (ou Catégories) → Ajouter → remplir avec des données valides → Enregistrer → observer la requête POST dans l'onglet Network.
- Attendu : 201 Created (standard REST pour une création de ressource).
- Obtenu : 200 OK sur POST /api/products et sur l'endpoint de création des catégories. Les éléments sont néanmoins correctement créés.
- Impact : aucun impact visible pour l'administrateur, non-respect des conventions REST.
- **Correction (13/11/2026)** : ajout de `@ResponseStatus(HttpStatus.CREATED)` sur l'endpoint de création des produits. `POST /api/products` renvoie désormais **201 Created** (vérifié par Newman en local et dans Jenkins, build #25).
- **Correction complémentaire (14/11/2026)** : ajout de `@ResponseStatus(HttpStatus.CREATED)` sur l'endpoint de création des catégories. `POST /api/categories` renvoie désormais **201 Created**. L'assertion de la collection Postman a été renforcée (201 attendu) et une étape de nettoyage (`DELETE /api/categories/{categoryId}`) a été ajoutée.
- **Vérification** : Newman en local et dans Jenkins (build #29) ✅. Toujours vérifié dans la collection actuelle (16 requêtes).

**BUG-002 — Erreur 403 et message générique sur un nom de produit trop long**
- Étapes : se connecter → Produits → Ajouter → saisir un nom de plus de 300 caractères avec des données valides → Enregistrer.
- Attendu : 400 Bad Request avec un message indiquant la longueur maximale autorisée.
- Obtenu : 403 Forbidden côté API, et le message générique « Une erreur est survenue... » affiché à l'écran. Le produit n'est pas créé.
- Impact : l'administrateur ne sait pas pourquoi l'enregistrement échoue ni comment corriger sa saisie ; une erreur de validation est présentée comme un refus d'accès.
- **Cause** : aucune validation sur la longueur du nom ; la colonne en base est limitée à 255 caractères, l'erreur SQL n'était pas gérée et se transformait en 403.
- **Correction (14/11/2026)** : ajout de `@NotBlank` et `@Size(max = 255)` sur le nom des produits et des catégories, et de `@Valid` dans le contrôleur des catégories. Un nom de 300 caractères renvoie désormais **400 Bad Request** avec le message « Le nom ne doit pas dépasser 255 caractères ».
- **Vérification** : test automatisé dans la collection Postman (nom généré de 300 caractères) : ✅ PASS (build #33).

**BUG-003 — Page blanche avec un token invalide**
- Étapes : se connecter → F12 → Application → localStorage → remplacer adminToken par « abc » → recharger la page.
- Attendu : suppression du token invalide et redirection vers /admin/login avec un message (ex. « Session expirée, veuillez vous reconnecter »).
- Obtenu : page blanche, aucune donnée affichée, aucun message.
- Impact : l'administrateur est bloqué sans explication (cas réel : token expiré). Point positif : aucune donnée n'est exposée.
- **Cause identifiée (13/11/2026)** : la route protégée `ProtectedRoute` (App.jsx) vérifie uniquement la présence du token dans le `localStorage`, et non sa validité. Avec un token invalide, le tableau de bord s'ouvre, l'API répond 403 et cette erreur n'est pas gérée côté front-end, d'où la page blanche.
- **Analyse complémentaire (14/11/2026)** : la console du navigateur affiche `TypeError: e.filter is not a function` dans `AdminDashboard.jsx`. Avec un token invalide, la réponse de l'API n'est pas une liste, le composant appelle `.filter()` dessus et React plante, ce qui efface tout l'écran. La page blanche a donc deux causes : un token non vérifié côté front-end et un composant qui ne gère pas une réponse inattendue.
- **Correction en cours** : un intercepteur de réponse Axios a été ajouté (sur 401/403 : suppression du token et redirection vers `/admin/login`). Restent à faire : protéger le composant (`Array.isArray`) et vérifier la validité du token (format et expiration) dans `ProtectedRoute`.
- **Test automatisé** : TC-AUTH-008 est automatisé avec Selenium (`SessionTest`) et échoue toujours, avec capture d'écran de la page blanche. Il servira de test de régression après la correction.

**BUG-004 — Doublon de catégorie autorisé**
- Étapes : se connecter → Catégories → créer « Accessoires » → créer à nouveau « Accessoires ».
- Attendu : refus avec un message indiquant que la catégorie existe déjà.
- Obtenu : la seconde catégorie est créée sans erreur.
- Impact : deux catégories identiques apparaissent dans le catalogue public et dans le filtre, ce qui crée de la confusion pour les visiteurs et répartit les produits entre deux catégories.
- **Correction (14/11/2026)** : avant la création ou la modification, le service vérifie si une catégorie porte déjà ce nom, sans tenir compte des majuscules ni des espaces (`existsByNameIgnoreCase`). Une nouvelle exception `ConflictException` est traduite en **409 Conflict** avec le message « Une catégorie avec le nom « … » existe déjà ».
- **Vérification** : 2 tests automatisés (doublon exact, doublon avec majuscules et espaces) : ✅ PASS (build #33).

**BUG-005 — Doublon de produit autorisé**
- Étapes : se connecter → Produits → créer un produit → créer un second produit avec le même nom.
- Attendu : refus ou avertissement indiquant qu'un produit portant ce nom existe déjà.
- Obtenu : le second produit est créé sans erreur ni avertissement.
- Impact : risque de produits en double dans le catalogue et d'incohérences de prix.
- **Règle métier définie (14/11/2026)** : deux produits ne peuvent pas porter le même nom (comparaison sans tenir compte des majuscules ni des espaces).
- **Correction (14/11/2026)** : même mécanisme que BUG-004 dans le service des produits → **409 Conflict** avec le message « Un produit avec le nom « … » existe déjà ».
- **Vérification** : test automatisé dans la collection Postman : ✅ PASS (build #33).

**BUG-006 — Erreur 403 à la suppression d'une catégorie contenant des produits**
- Étapes : se connecter en tant qu'admin → Catégories → cliquer sur « Supprimer » pour une catégorie liée à des produits (id 16) → confirmer → observer la requête dans l'onglet Network.
- Attendu : refus explicite (ex. 409 Conflict) avec un message du type « Impossible de supprimer : cette catégorie contient des produits », ou comportement défini dans les spécifications (réaffectation des produits).
- Obtenu : DELETE http://localhost:9090/api/categories/16 → 403 Forbidden, alors que l'administrateur est authentifié.
- Impact : l'administrateur pense ne pas avoir les droits, alors que le refus est dû à la présence de produits liés. Aucune indication ne lui permet de comprendre ni de résoudre le problème.
- **Correction (14/11/2026)** : avant la suppression, le service compte les produits de la catégorie (`countByCategoryId`). S'il y en a, la suppression est refusée avec **409 Conflict** et le message « Impossible de supprimer cette catégorie : elle contient N produit(s). Supprimez ou déplacez-les d'abord. »
- **Vérification** : test automatisé (suppression refusée tant que la catégorie contient un produit, puis acceptée une fois le produit supprimé) : ✅ PASS (build #33).

**BUG-007 — Absence de validation du prix côté back-end**
- Étapes : dans Postman, exécuter POST /api/auth/login pour obtenir le token → envoyer POST /api/products avec le header Authorization: Bearer <token> et un body valide contenant "price": -50.
- Attendu : 400 Bad Request avec un message indiquant que le prix doit être positif ; aucune insertion en base.
- Obtenu : 200 OK, le produit est créé avec un prix de -50.
- Impact : la validation du prix n'existe que dans le formulaire React. Toute donnée envoyée directement à l'API (script, outil, futur client mobile, erreur d'intégration) contourne ce contrôle, et un prix négatif peut apparaître dans le catalogue public et dans le message de commande WhatsApp.
- Justification de la sévérité : majeure et non critique, car seul un administrateur authentifié peut appeler cet endpoint (le test sans token renvoie 403).
- Recommandation : ajouter des annotations de validation sur le DTO (ex. @Positive sur le prix, @NotBlank et @Size sur le nom) et @Valid dans le contrôleur, combinées au gestionnaire d'erreurs global renvoyant 400.
- Remarque méthodologique : une première exécution renvoyait 403 car le token n'était pas transmis. Le test a été corrigé (héritage de l'authentification de la collection) avant de conclure à l'anomalie.
- **Correction (13/11/2026)** : ajout de `@NotNull` et `@Positive` sur le prix, de `@Valid` dans le contrôleur (création et modification) et d'un gestionnaire global des erreurs de validation (`@RestControllerAdvice`). `POST /api/products` avec `price = -50` renvoie désormais **400 Bad Request** avec le message « Le prix doit être supérieur à 0 », sans insertion en base.
- **Vérification** : TC-API-002 automatisé dans la collection Postman, exécuté par Newman dans Jenkins à chaque push : ✅ PASS (builds #25 à #33). Le test sert de test de régression.

**BUG-008 — Ressource inexistante renvoyée en 403 Forbidden au lieu de 404 Not Found**
- Étapes : se connecter (token admin) → envoyer `PUT /api/products/35` ou `DELETE /api/products/34` sur des produits qui n'existent plus, ou `POST /api/products` avec une catégorie inexistante.
- Attendu : **404 Not Found** (ou 400 pour une catégorie inexistante dans le corps de la requête) avec un message explicite (ex. « Produit introuvable »).
- Obtenu : **403 Forbidden**. Les logs du backend montrent l'exception réelle : `RuntimeException: product not found with id:35` (ProductService.updateProduct).
- Impact : l'administrateur et les clients de l'API pensent à un problème de droits alors que la ressource n'existe pas. Le problème a aussi été observé dans le pipeline Jenkins : sur une base vide, la création d'un produit lié à une catégorie inexistante renvoyait 403.
- Recommandation : lever une exception dédiée (ex. `ResourceNotFoundException`) dans le service et la traduire en 404 dans le gestionnaire d'erreurs global.
- **Correction (14/11/2026)** : création d'une exception dédiée `ResourceNotFoundException`, levée par les services des produits et des catégories lorsqu'une ressource est introuvable (consultation, modification, suppression, catégorie inexistante dans un produit). Le gestionnaire d'erreurs global la traduit en **404 Not Found** avec un message explicite (ex. « Produit introuvable avec l'id : 99999 »).
- **Vérification** : 4 tests automatisés (DELETE et PUT d'un produit inexistant, création d'un produit avec une catégorie inexistante, suppression d'une catégorie inexistante) : ✅ PASS (build #33).
- **Remarque méthodologique** : un premier essai renvoyait encore 403 car la requête de test utilisait la méthode POST au lieu de DELETE, et un autre car le corps JSON envoyait `"category": 9999` au lieu de `"category": {"id": 9999}`. Les logs du backend ont permis d'identifier ces erreurs de test avant de conclure.

**BUG-009 — Mot de passe administrateur affiché en clair dans les logs**
- Étapes : démarrer le backend (Docker ou Kubernetes) → consulter les logs (`docker compose logs backend` ou `kubectl logs deployment/backend`).
- Attendu : aucune donnée sensible (mot de passe, token, secret) dans les logs.
- Obtenu : au démarrage, l'Admin Seeder affiche l'adresse e-mail **et le mot de passe** du compte administrateur en clair (« Admin créé : … / … »).
- Impact : les logs sont souvent consultés par plusieurs personnes ou envoyés vers des outils externes (supervision, CI). Toute personne ayant accès aux logs peut se connecter en tant qu'administrateur. Le mot de passe par défaut est en outre faible.
- Recommandation : supprimer le mot de passe du message de log, lire les identifiants initiaux depuis des variables d'environnement (Secret), et imposer un mot de passe fort.
- **Correction (14/11/2026)** : le message de l'Admin Seeder n'affiche plus que l'adresse e-mail (« Admin créé : hasnae@electrolink.com »).
- **Vérification** : démarrage d'un environnement temporaire sur une base vide, puis recherche de « Admin » dans les logs : le mot de passe n'apparaît plus ✅.
- **Risque restant** : le mot de passe initial reste écrit dans le code source (`AdminSeeder`) et dans la requête Login de la collection Postman. Recommandation : le lire depuis une variable d'environnement (`ADMIN_PASSWORD`) et le transmettre à Newman via les Credentials Jenkins.

### Analyse transverse

BUG-002 et BUG-006 présentent le même symptôme : une erreur liée aux données (champ trop long, contrainte de clé étrangère) est renvoyée sous forme de **403 Forbidden** à un administrateur authentifié. La cause probable est commune : les exceptions côté back-end ne sont pas gérées, Spring Boot redirige alors vers son endpoint d'erreur interne (/error), qui est bloqué par la configuration de Spring Security. Une correction unique est recommandée : un gestionnaire d'erreurs global (@ControllerAdvice) renvoyant des codes adaptés (400, 409) avec des messages explicites, et l'autorisation de l'endpoint /error.

BUG-007 confirme cette fragilité du back-end : les contrôles de données reposent uniquement sur le front-end, alors qu'ils doivent être appliqués côté serveur.

BUG-008 confirme l'analyse : toute exception non gérée (ressource introuvable, contrainte de données) se transforme en 403. La correction de BUG-007 a validé la solution recommandée : avec un gestionnaire d'erreurs global, l'erreur de validation renvoie bien **400** au lieu de 403. Étendre ce gestionnaire aux autres exceptions corrigerait BUG-002, BUG-006 et BUG-008.

**Validation (14/11/2026)** : l'analyse est confirmée. Le gestionnaire d'erreurs global traite désormais chaque type d'erreur avec le code adapté : 400 (validation, JSON mal formé), 404 (ressource introuvable), 409 (doublon, catégorie non vide, contrainte de base de données). Plus aucun cas testé ne renvoie de faux 403. Une leçon de diagnostic en ressort : un **403 avec un corps vide et aucune trace dans les logs** indique un problème d'authentification (token absent), alors qu'une erreur du code laisse toujours une trace dans les logs.

## 9. Risques et remarques

- **Page blanche avec un token invalide** : BUG-003 reste ouvert (voir section 8).
- **Identifiants administrateur dans le code** : le mot de passe initial est écrit dans `AdminSeeder` et dans la collection Postman (voir BUG-009).
- **Protection API partielle** : la modification (PUT) et les endpoints catégories sans token n'ont pas été testés.
- **Tests d'interface hors CI** : les tests Selenium ne sont pas encore intégrés au pipeline Jenkins.
- **Analyse statique hors CI** : SonarQube a été testé localement mais n'est pas encore intégré au pipeline Jenkins.
- **Compatibilité mobile non vérifiée** : la commande via WhatsApp étant principalement utilisée sur smartphone, l'affichage responsive est à tester.
- **Stockage du token dans le localStorage** : pratique courante mais exposée en cas de faille XSS ; le test XSS réalisé est positif.

## 10. Conclusion et recommandations

La partie publique est entièrement fonctionnelle : affichage du catalogue, recherche, filtrage, fiche détail produit et commande via WhatsApp. Le tableau de bord administrateur est opérationnel : authentification, protection des routes, CRUD des produits et des catégories. Les validations côté interface sont en place, l'injection de script est neutralisée et l'API refuse les opérations d'écriture sans authentification.

Sur 33 cas de test, 25 sont réussis et 8 ont échoué, pour 7 anomalies distinctes, toutes situées dans l'espace d'administration : quatre majeures, dont trois liées à la gestion des erreurs (BUG-002, BUG-003, BUG-006) et une liée à l'absence de validation côté back-end (BUG-007), deux liées à l'absence de contrôle des doublons (BUG-004, BUG-005) et une mineure sur les codes HTTP de création (BUG-001).

**Recommandations avant mise en production :**
1. Mettre en place une gestion globale des erreurs back-end (corrige BUG-002 et BUG-006) et gérer le token invalide côté front-end (BUG-003).
2. Définir et implémenter la règle de suppression d'une catégorie contenant des produits (refus explicite ou réaffectation).
3. Ajouter une contrainte d'unicité sur le nom des catégories et définir la règle pour les produits.
4. Renvoyer 201 Created sur les endpoints de création.
5. Ajouter les validations côté back-end sur tous les champs (corrige BUG-007 et BUG-002) et les vérifier via Postman.
6. Compléter les tests de sécurité : PUT sans token et endpoints catégories sans token.
7. Tester l'affichage responsive sur mobile.
8. Mettre en place des tests de régression automatisés sur les parcours critiques.

**Suivi des recommandations (14/11/2026) :** recommandation 1 réalisée pour le back-end (gestionnaire d'erreurs global : 400, 404, 409), en cours pour le front-end (BUG-003) ; recommandation 2 réalisée (refus explicite en 409) ; recommandation 3 réalisée (unicité des catégories et des produits) ; recommandation 4 réalisée ; recommandation 5 réalisée (prix et nom) ; recommandation 8 réalisée pour l'API (Newman + Jenkins) et pour les parcours critiques de l'interface (Selenium, exécution locale).

## 11. Campagne de vérification et de régression (13–14/11/2026)

### 11.1 Objectif

Vérifier les corrections des anomalies, mettre en place des tests de régression API automatisés exécutés à chaque push, et compléter la campagne avec de nouveaux cas de test identifiés pendant la conteneurisation (Docker, Kubernetes) et pendant les corrections.

### 11.2 Automatisation des tests API

La collection Postman a été rendue autonome et intégrée au pipeline Jenkins :

- **Données de test indépendantes** : la collection crée sa propre catégorie et son propre produit, enregistre leurs identifiants (`categoryId`, `productId`) et les supprime en fin d'exécution. Elle fonctionne ainsi sur une base vide.
- **Exécution** : Newman (`newman run ElectroLink-API.postman_collection.json --env-var baseUrl=...`), avec un rapport HTML (htmlextra).
- **Pipeline Jenkins** : Build → Test → Package → Archive → démarrage d'un environnement de test éphémère (PostgreSQL + backend via Docker Compose) → tests Newman → archivage de `newman-report.html` → nettoyage de l'environnement.
- **Règle de statut** : si un test API échoue, le build passe en **UNSTABLE** (orange) et le rapport reste disponible.

| Étape | Requête | Assertions |
|---|---|---|
| 1 | POST /api/auth/login | 200, token récupéré |
| 2 | POST /api/categories | **201 Created (BUG-001)**, enregistrement de `categoryId` et `categoryName` |
| 3 | POST /api/categories (même nom) | **409 Conflict (BUG-004)** + message « existe déjà » |
| 4 | POST /api/categories (même nom, majuscules et espaces) | **409 Conflict (BUG-004)** + message « existe déjà » |
| 5 | POST /api/products | **201 Created (BUG-001)**, enregistrement de `productId` et `productName` |
| 6 | POST /api/products (même nom) | **409 Conflict (BUG-005)** + message « existe déjà » |
| 7 | POST /api/products (nom de 300 caractères) | **400 Bad Request (BUG-002)** + message sur la longueur maximale |
| 8 | DELETE /api/categories/{categoryId} (catégorie non vide) | **409 Conflict (BUG-006)** + message « contient » |
| 9 | DELETE /api/products/{productId} | 200 ou 204 |
| 10 | DELETE /api/products/{productId} (déjà supprimé) | **404 Not Found (BUG-008)** + message « Produit introuvable » |
| 11 | PUT /api/products/99999 | **404 Not Found (BUG-008)** + message « Produit introuvable » |
| 12 | POST /api/products (catégorie inexistante) | **404 Not Found (BUG-008)** + message « Catégorie introuvable » |
| 13 | POST /api/products sans token | 403 |
| 14 | POST /api/products avec price = -50 | **400 Bad Request (BUG-007)** |
| 15 | DELETE /api/categories/{categoryId} (catégorie vide) | 200 ou 204 (nettoyage) |
| 16 | DELETE /api/categories/{id inexistant} | **404 Not Found (BUG-008)** + message « Catégorie introuvable » |

**Historique des builds :** avant correction, le pipeline était **UNSTABLE** et détectait automatiquement BUG-001 et BUG-007. Après correction, le build **#25** est **SUCCESS** : toutes les assertions passent.

Le 14/11/2026, après la correction de la partie catégories de BUG-001, le build **#29** est **SUCCESS** (7 requêtes, 8 assertions). Après la correction de BUG-002, BUG-004, BUG-005, BUG-006 et BUG-008, le build **#33** est **SUCCESS** : **16 requêtes, 26 assertions, 0 échec**.

### 11.3 Re-test des anomalies corrigées

| ID | Cas de test | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|
| TC-PROD-001 | Création d'un produit valide | 201 Created | 201 Created (13/11) | ✅ PASS |
| TC-CAT-001 | Création d'une catégorie valide | 201 Created | 201 Created (14/11) | ✅ PASS |
| TC-API-002 | Produit avec prix négatif via l'API | 400, aucune insertion | 400, « Le prix doit être supérieur à 0 » (13/11) | ✅ PASS |
| TC-PROD-010 | Nom de produit de plus de 255 caractères | 400 + longueur maximale | 400, « Le nom ne doit pas dépasser 255 caractères » (14/11) | ✅ PASS |
| TC-PROD-011 | Produit en doublon | Refus + message clair | 409, « Un produit avec le nom … existe déjà » (14/11) | ✅ PASS |
| TC-CAT-002 | Catégorie en doublon | Refus + message clair | 409, « Une catégorie avec le nom … existe déjà » (14/11) | ✅ PASS |
| TC-CAT-004 | Suppression d'une catégorie contenant des produits | 409 + message explicite | 409, « Impossible de supprimer cette catégorie : elle contient 1 produit(s)… » (14/11) | ✅ PASS |
| TC-PROD-012 | Modification d'un produit inexistant | 404 + message | 404, « Produit introuvable » (14/11) | ✅ PASS |
| TC-PROD-013 | Suppression d'un produit inexistant | 404 + message | 404, « Produit introuvable » (14/11) | ✅ PASS |
| TC-PROD-014 | Produit avec une catégorie inexistante | 400 ou 404 + message | 404, « Catégorie introuvable » (14/11) | ✅ PASS |
| TC-SEC-004 | Absence de données sensibles dans les logs | Aucun mot de passe dans les logs | Seule l'adresse e-mail est affichée (14/11) | ✅ PASS |
| TC-AUTH-008 | Accès avec token falsifié | Redirection vers la connexion | Page blanche (`e.filter is not a function`) (14/11) | ❌ FAIL (BUG-003) |

### 11.4 Nouveaux cas de test

| ID | Cas de test | Données | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|---|
| TC-PROD-012 | Modification d'un produit inexistant | PUT /api/products/35, token admin | 404 Not Found + message | **403 Forbidden** (log : `product not found with id:35`) | ❌ FAIL (BUG-008) |
| TC-PROD-013 | Suppression d'un produit inexistant | DELETE /api/products/34, token admin | 404 Not Found + message | **403 Forbidden** | ❌ FAIL (BUG-008) |
| TC-PROD-014 | Création d'un produit avec une catégorie inexistante | POST /api/products, catégorie absente de la base | 400 ou 404 + message | **403 Forbidden** (observé dans Jenkins sur base vide) | ❌ FAIL (BUG-008) |
| TC-SEC-004 | Absence de données sensibles dans les logs | Démarrage du backend | Aucun mot de passe ni secret dans les logs | Identifiant et mot de passe admin affichés en clair | ❌ FAIL (BUG-009) |
| TC-CAT-005 | Suppression d'une catégorie inexistante | DELETE /api/categories/{id inexistant}, token admin | 404 Not Found + message | 404, « Catégorie introuvable » (14/11) | ✅ PASS |
| TC-CAT-006 | Catégorie en doublon avec majuscules et espaces différents | « Catégorie NEWMAN … » entouré d'espaces | 409 Conflict + message | 409, « existe déjà » (14/11) | ✅ PASS |

Remarque : la colonne « Résultat obtenu » des quatre premiers cas correspond à leur première exécution (13/11). Leur re-test après correction est présenté en section 11.3.

### 11.5 Automatisation des tests d'interface (Selenium)

Un projet de tests séparé (`electrolink-ui-tests`) automatise les parcours critiques de l'interface dans un vrai navigateur Chrome.

- **Outils** : Selenium 4, JUnit 5, Maven (Java 21).
- **Organisation** : Page Object Model (une classe par page : `CatalogPage`, `LoginPage`, `DashboardPage`) et classe de base commune (`BaseTest`) qui ouvre un navigateur neuf avant chaque test.
- **Preuves** : capture d'écran automatique dans `target/screenshots/` en cas d'échec.
- **Sécurité** : le mot de passe administrateur n'est pas écrit dans le code ; il est fourni au lancement (`mvn test -Dadmin.password=...`).

| ID | Cas de test | Classe | Résultat (14/11/2026) | Statut |
|---|---|---|---|---|
| TC-PUB-001 | Le catalogue (`/catalog`) affiche des produits avec leur prix | `CatalogTest` | Produits et prix affichés | ✅ PASS |
| TC-AUTH-001 | Connexion avec des identifiants valides | `LoginTest` | Redirection vers `/admin/dashboard` | ✅ PASS |
| TC-AUTH-002 | Connexion avec des identifiants incorrects | `LoginTest` | Message « Email ou mot de passe incorrect » affiché | ✅ PASS |
| TC-AUTH-008 | Token falsifié → redirection vers la connexion | `SessionTest` | Page blanche, pas de redirection | ❌ FAIL (BUG-003) |

**Résultat :** 4 tests exécutés, 3 réussis, 1 échec correspondant à l'anomalie connue BUG-003.

**Remarque méthodologique :** lors de la première exécution, TC-PUB-001 échouait car le test visait une mauvaise adresse (`/catalogue` au lieu de `/catalog`). L'adresse a été vérifiée dans la configuration des routes React (`App.jsx`) et le test corrigé avant de conclure. Il s'agissait d'une erreur du test, pas de l'application.

### 11.6 État actuel

| Indicateur | Campagne initiale (04/11) | État au 14/11 |
|---|---|---|
| Cas de test | 33 | 39 |
| ✅ PASS | 25 | 38 |
| ❌ FAIL | 8 | 1 |
| Anomalies ouvertes | 7 | 1 (BUG-003, en cours) |
| Anomalies corrigées et vérifiées | 0 | 8 (BUG-001, BUG-002, BUG-004 à BUG-009) |
| Tests API automatisés | Exécution manuelle dans Postman | 16 requêtes / 26 assertions exécutées par Newman dans Jenkins à chaque push |
| Tests d'interface automatisés | Aucun | 4 tests Selenium (3 ✅, 1 ❌ BUG-003), exécution locale |

Le taux de réussite passe de 76 % (25/33) à 97 % (38/39). Chaque correction est protégée contre la régression par un test automatisé exécuté dans le pipeline d'intégration continue.

### 11.7 Prochaines étapes

1. Terminer la correction de BUG-003 : protéger `AdminDashboard` contre une réponse inattendue (`Array.isArray`), vérifier le format et l'expiration du token dans `ProtectedRoute`, puis valider avec le test Selenium `SessionTest`.
2. Intégrer les tests Selenium au pipeline Jenkins (Chrome en mode headless).
3. Intégrer l'analyse SonarQube au pipeline Jenkins, avec le token dans les Credentials et l'attente du Quality Gate.
4. Sortir le mot de passe administrateur du code et de la collection Postman (variable d'environnement et Credentials Jenkins).
5. Compléter les tests de sécurité : PUT sans token et endpoints catégories sans token.
6. Ajouter de nouveaux parcours Selenium (création d'un produit depuis le tableau de bord, recherche et filtrage du catalogue).