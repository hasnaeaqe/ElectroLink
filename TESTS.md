# Rapport de test — ElectroLink

## 1. Informations générales

| Élément | Détail |
|---|---|
| Projet | ElectroLink |
| Description | Plateforme web full-stack de présentation de produits électroniques et d'accessoires tech. Les visiteurs consultent le catalogue, parcourent les catégories, affichent le détail des produits et passent commande via WhatsApp. Un tableau de bord administrateur sécurisé permet de gérer les produits et les catégories. |
| Technologies | Back-end Java Spring Boot, Front-end React, base PostgreSQL |
| Version testée | Commit « docs: add ElectroLink project README » |
| Testeuse | Hasnae Aqajjef |
| Date d'exécution | 04/11/2026 |
| Type de campagne | Tests fonctionnels manuels, tests négatifs, tests de sécurité de base et tests d'API avec Postman (approche boîte grise) |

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
- Tests unitaires (JUnit) et tests automatisés de l'interface (Selenium)

Remarque : l'application ne comporte pas de gestion des utilisateurs. Seul le compte administrateur a accès au tableau de bord.

## 4. Environnement de test

| Composant | Détail |
|---|---|
| Front-end | http://localhost:5173 |
| Back-end (API) | http://localhost:9090 |
| Navigateur | Google Chrome + DevTools (onglets Network et Application) |
| Base de données | PostgreSQL (vérification directe des données) |
| Outil API | Postman |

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
| BUG-001 | [Produits / Catégories] Les API de création renvoient 200 au lieu de 201 | TC-PROD-001, TC-CAT-001 | Mineure | Basse | Nouveau |
| BUG-002 | [Produits] Un nom de plus de 300 caractères renvoie 403 Forbidden et un message générique au lieu d'une erreur de validation | TC-PROD-010 | Majeure | Moyenne | Nouveau |
| BUG-003 | [Authentification] Un token invalide affiche une page blanche au lieu de rediriger vers la connexion | TC-AUTH-008 | Majeure | Moyenne | Nouveau |
| BUG-004 | [Catégories] Il est possible de créer deux catégories portant le même nom | TC-CAT-002 | Mineure | Moyenne | Nouveau |
| BUG-005 | [Produits] Il est possible de créer deux produits portant le même nom | TC-PROD-011 | Mineure | Basse | Nouveau |
| BUG-006 | [Catégories] La suppression d'une catégorie contenant des produits renvoie 403 Forbidden au lieu d'un refus explicite | TC-CAT-004 | Majeure | Moyenne | Nouveau |
| BUG-007 | [Produits] L'API accepte un prix négatif : aucune validation côté back-end | TC-API-002 | Majeure | Haute | Nouveau |

### Détail des anomalies

**BUG-001 — Code HTTP incorrect à la création d'un produit ou d'une catégorie**
- Étapes : se connecter → Produits (ou Catégories) → Ajouter → remplir avec des données valides → Enregistrer → observer la requête POST dans l'onglet Network.
- Attendu : 201 Created (standard REST pour une création de ressource).
- Obtenu : 200 OK sur POST /api/products et sur l'endpoint de création des catégories. Les éléments sont néanmoins correctement créés.
- Impact : aucun impact visible pour l'administrateur, non-respect des conventions REST.

**BUG-002 — Erreur 403 et message générique sur un nom de produit trop long**
- Étapes : se connecter → Produits → Ajouter → saisir un nom de plus de 300 caractères avec des données valides → Enregistrer.
- Attendu : 400 Bad Request avec un message indiquant la longueur maximale autorisée.
- Obtenu : 403 Forbidden côté API, et le message générique « Une erreur est survenue... » affiché à l'écran. Le produit n'est pas créé.
- Impact : l'administrateur ne sait pas pourquoi l'enregistrement échoue ni comment corriger sa saisie ; une erreur de validation est présentée comme un refus d'accès.

**BUG-003 — Page blanche avec un token invalide**
- Étapes : se connecter → F12 → Application → localStorage → remplacer adminToken par « abc » → recharger la page.
- Attendu : suppression du token invalide et redirection vers /admin/login avec un message (ex. « Session expirée, veuillez vous reconnecter »).
- Obtenu : page blanche, aucune donnée affichée, aucun message.
- Impact : l'administrateur est bloqué sans explication (cas réel : token expiré). Point positif : aucune donnée n'est exposée.

**BUG-004 — Doublon de catégorie autorisé**
- Étapes : se connecter → Catégories → créer « Accessoires » → créer à nouveau « Accessoires ».
- Attendu : refus avec un message indiquant que la catégorie existe déjà.
- Obtenu : la seconde catégorie est créée sans erreur.
- Impact : deux catégories identiques apparaissent dans le catalogue public et dans le filtre, ce qui crée de la confusion pour les visiteurs et répartit les produits entre deux catégories.

**BUG-005 — Doublon de produit autorisé**
- Étapes : se connecter → Produits → créer un produit → créer un second produit avec le même nom.
- Attendu : refus ou avertissement indiquant qu'un produit portant ce nom existe déjà.
- Obtenu : le second produit est créé sans erreur ni avertissement.
- Impact : risque de produits en double dans le catalogue et d'incohérences de prix.
- Remarque : la règle d'unicité n'est pas définie dans les spécifications. À valider avec le responsable produit (un même nom peut être légitime pour des variantes).

**BUG-006 — Erreur 403 à la suppression d'une catégorie contenant des produits**
- Étapes : se connecter en tant qu'admin → Catégories → cliquer sur « Supprimer » pour une catégorie liée à des produits (id 16) → confirmer → observer la requête dans l'onglet Network.
- Attendu : refus explicite (ex. 409 Conflict) avec un message du type « Impossible de supprimer : cette catégorie contient des produits », ou comportement défini dans les spécifications (réaffectation des produits).
- Obtenu : DELETE http://localhost:9090/api/categories/16 → 403 Forbidden, alors que l'administrateur est authentifié.
- Impact : l'administrateur pense ne pas avoir les droits, alors que le refus est dû à la présence de produits liés. Aucune indication ne lui permet de comprendre ni de résoudre le problème.

**BUG-007 — Absence de validation du prix côté back-end**
- Étapes : dans Postman, exécuter POST /api/auth/login pour obtenir le token → envoyer POST /api/products avec le header Authorization: Bearer <token> et un body valide contenant "price": -50.
- Attendu : 400 Bad Request avec un message indiquant que le prix doit être positif ; aucune insertion en base.
- Obtenu : 200 OK, le produit est créé avec un prix de -50.
- Impact : la validation du prix n'existe que dans le formulaire React. Toute donnée envoyée directement à l'API (script, outil, futur client mobile, erreur d'intégration) contourne ce contrôle, et un prix négatif peut apparaître dans le catalogue public et dans le message de commande WhatsApp.
- Justification de la sévérité : majeure et non critique, car seul un administrateur authentifié peut appeler cet endpoint (le test sans token renvoie 403).
- Recommandation : ajouter des annotations de validation sur le DTO (ex. @Positive sur le prix, @NotBlank et @Size sur le nom) et @Valid dans le contrôleur, combinées au gestionnaire d'erreurs global renvoyant 400.
- Remarque méthodologique : une première exécution renvoyait 403 car le token n'était pas transmis. Le test a été corrigé (héritage de l'authentification de la collection) avant de conclure à l'anomalie.

### Analyse transverse

BUG-002 et BUG-006 présentent le même symptôme : une erreur liée aux données (champ trop long, contrainte de clé étrangère) est renvoyée sous forme de **403 Forbidden** à un administrateur authentifié. La cause probable est commune : les exceptions côté back-end ne sont pas gérées, Spring Boot redirige alors vers son endpoint d'erreur interne (/error), qui est bloqué par la configuration de Spring Security. Une correction unique est recommandée : un gestionnaire d'erreurs global (@ControllerAdvice) renvoyant des codes adaptés (400, 409) avec des messages explicites, et l'autorisation de l'endpoint /error.

BUG-007 confirme cette fragilité du back-end : les contrôles de données reposent uniquement sur le front-end, alors qu'ils doivent être appliqués côté serveur.

## 9. Risques et remarques

- **Gestion des erreurs back-end** : d'autres erreurs non encore identifiées risquent de produire le même 403 trompeur (voir analyse transverse).
- **Protection API partielle** : la modification (PUT) et les endpoints catégories sans token n'ont pas été testés.
- **Règles d'unicité non spécifiées** : à clarifier pour les produits et les catégories.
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