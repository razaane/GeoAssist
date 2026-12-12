## Tech Stack

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)

# 🌍 GeoAssist

**Plateforme de gestion et de prise en charge des interventions géolocalisées.**

GeoAssist est une application web permettant aux clients de signaler des incidents sur leurs sites et aux techniciens de rechercher et de prendre en charge les interventions situées à proximité de leur position géographique.

## 1. Contexte du projet

GeoAssist répond au besoin de centraliser les demandes d'intervention, de faciliter leur attribution aux techniciens et d'assurer leur suivi depuis le signalement jusqu'à la clôture.

### Objectifs

- Centraliser les sites et les demandes d'intervention.
- Géolocaliser les sites et les techniciens.
- Rechercher les interventions selon un rayon géographique.
- Garantir une prise en charge contrôlée des interventions.
- Assurer la traçabilité des changements de statut.
- Fournir des statistiques de suivi par secteur.

## 2. Fonctionnalités

### Authentification et sécurité

- Connexion et déconnexion.
- Authentification par JWT.
- Hachage des mots de passe avec bcrypt.
- Gestion des rôles Client et Technicien.
- Protection des routes frontend et backend.
- Validation des données.
- Gestion centralisée des erreurs.

### Espace Client

- Tableau de bord.
- Consultation des secteurs actifs.
- Consultation et création des sites.
- Localisation des sites sur une carte interactive.
- Modification des informations des sites.
- Protection du secteur et de la localisation après le premier signalement.
- Création des demandes d'intervention.
- Consultation et filtrage des interventions.
- Consultation de l'historique des statuts.
- Ajout de notes avant la clôture.
- Consultation des statistiques par secteur.

### Espace Technicien

- Tableau de bord personnel.
- Gestion de la disponibilité.
- Récupération de la position GPS.
- Sélection manuelle de la position sur une carte.
- Enregistrement de la dernière position avec horodatage.
- Recherche des interventions dans un rayon de 0,1 à 50 km.
- Affichage des cinq interventions les plus proches.
- Visualisation des interventions sur une carte interactive.
- Prise en charge d'une intervention.
- Consultation des missions affectées.
- Démarrage et clôture des interventions.
- Ajout de notes et consultation de l'historique.

## 3. Règles métier

- Un client accède uniquement à ses propres sites et interventions.
- Un nouveau site doit être associé à un secteur actif.
- Une intervention doit concerner un site appartenant au client connecté.
- La localisation d'une intervention est copiée depuis celle du site.
- La localisation et le secteur d'un site ne sont plus modifiables après son premier signalement.
- Un technicien doit être disponible et posséder une position enregistrée pour rechercher ou accepter une intervention.
- Un technicien ne peut avoir qu'une seule mission active à la fois.
- La prise en charge vérifie le statut de l'intervention et sa présence dans le rayon sélectionné.
- Un technicien ne peut pas devenir indisponible pendant une mission active.
- Chaque changement de statut est enregistré dans l'historique.
- Les notes sont limitées à 1 000 caractères.
- Une intervention terminée ne peut plus être rouverte ni recevoir de nouvelles notes.

## 4. Cycle de vie d'une intervention

```text
À prendre en charge
        |
        v
     Affectée
        |
        v
     En cours
        |
        v
     Terminée
```

| Statut | Description |
|---|---|
| À prendre en charge | Intervention créée par un client |
| Affectée | Intervention acceptée par un technicien |
| En cours | Intervention démarrée par le technicien |
| Terminée | Intervention clôturée |

Chaque transition conserve le statut, l'auteur et la date du changement.

## 5. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React | Interface utilisateur |
| Vite | Environnement de développement frontend |
| React Router | Navigation et routes protégées |
| Axios | Communication avec l'API REST |
| Leaflet / React Leaflet | Cartographie interactive |
| OpenStreetMap | Fond cartographique |
| Lucide React | Icônes |
| Node.js | Environnement backend |
| Express.js | API REST |
| MongoDB | Base de données NoSQL |
| Mongoose | Modélisation des données |
| GeoJSON | Représentation des coordonnées géographiques |
| JWT | Authentification |
| bcrypt | Hachage des mots de passe |
| Joi | Validation des données |
| Swagger / OpenAPI | Documentation de l'API |
| Jest | Tests unitaires |
| Docker Compose | Conteneurisation |
| Git / GitHub | Gestion des versions |
| Jira | Gestion et suivi du projet |

## 6. Architecture du projet

L'application repose sur une architecture frontend/backend séparée avec une base de données MongoDB.

```text
React / Vite
      |
      | HTTP / REST / JSON
      v
Express.js
      |
      v
Routes
      |
      v
Middlewares
      |
      v
Controllers
      |
      v
Services
      |
      v
Repositories
      |
      v
Mongoose / MongoDB
```

### Responsabilités des couches

- **Routes :** définition des endpoints.
- **Middlewares :** authentification, autorisation et validation.
- **Controllers :** traitement des requêtes et réponses HTTP.
- **Services :** logique métier.
- **Repositories :** accès aux données.
- **Models :** définition des schémas MongoDB.

## 7. Structure du repository

```text
GeoAssist/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   ├── tests/
│   │   └── services/
│   │       ├── authService.test.js
│   │       ├── interventionService.test.js
│   │       └── technicienService.test.js
│   └── package.json
│
├── front/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── client/
│   │   │   └── technicien/
│   │   ├── routes/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
├── docker-compose.yml
└── README.md
```

## 8. Modélisation des données

La base de données contient quatre collections principales.

| Collection | Description |
|---|---|
| Users | Clients et techniciens |
| Secteurs | Domaines d'intervention |
| Sites | Sites géolocalisés appartenant aux clients |
| Interventions | Signalements, affectations, notes et historique |

### Relations

- Un client possède plusieurs sites.
- Un secteur peut être associé à plusieurs sites.
- Un site peut recevoir plusieurs interventions.
- Un client peut créer plusieurs interventions.
- Un technicien peut traiter plusieurs interventions successivement.
- Une intervention contient son historique et ses notes.

### Géolocalisation

Les positions géographiques sont représentées au format GeoJSON.

```json
{
  "type": "Point",
  "coordinates": [-8.0025, 31.6348]
}
```

L'ordre des coordonnées est :

```text
[longitude, latitude]
```

La recherche géographique utilise :

- Les index MongoDB `2dsphere`.
- L'opérateur d'agrégation `$geoNear`.
- L'opérateur `$geoWithin`.
- Le rayon de recherche exprimé en kilomètres.
- Le classement des interventions par distance croissante.

Les distances correspondent à des distances géographiques à vol d'oiseau et non à des itinéraires routiers.

## 9. Installation et démarrage

### Prérequis

- Git
- Docker
- Docker Compose

### Cloner le projet

```bash
git clone <URL_DU_REPOSITORY>
cd GeoAssist
```

### Configuration des variables d'environnement

Créer les fichiers `.env` nécessaires à partir des fichiers `.env.example` fournis.

Exemple de configuration backend :

```env
PORT=5000
MONGO_URI=mongodb://mongo:27017/geoassist
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=24h
```

La clé JWT doit être remplacée par une valeur secrète sécurisée.

Les fichiers `.env` contenant des informations sensibles ne doivent pas être versionnés.

### Démarrer les conteneurs

```bash
docker compose up -d --build
```

### Vérifier les conteneurs

```bash
docker compose ps
```

### Services disponibles

| Service | Port | Adresse |
|---|---:|---|
| Frontend | 5173 | http://localhost:5173 |
| Backend | 5000 | http://localhost:5000 |
| MongoDB | 27017 | localhost:27017 |
| Swagger | 5000 | http://localhost:5000/api-docs |

### Vérifier le backend

```bash
curl http://localhost:5000/api/health
```

### Consulter les logs

```bash
docker compose logs -f backend
```

### Arrêter l'application

```bash
docker compose down
```

## 10. Initialisation des données

Un script de seed permet d'initialiser les données de démonstration.

```bash
docker compose exec backend node src/seed.js
```

Le jeu de données contient :

| Données | Quantité |
|---|---:|
| Clients | 2 |
| Techniciens | 2 |
| Secteurs | 3 |
| Sites | 6 |
| Interventions | 10 |

Les interventions possèdent différents statuts afin de tester les fonctionnalités de l'application.

Les comptes de démonstration et leurs identifiants sont définis dans le script de seed.

## 11. Documentation de l'API REST

La documentation interactive est accessible via Swagger :

http://localhost:5000/api-docs

### Authentification

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Connexion |
| GET | `/api/auth/me` | Profil connecté |

### Secteurs

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/secteurs` | Consulter les secteurs |

### Sites

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/sites` | Consulter ses sites |
| POST | `/api/sites` | Créer un site |
| PATCH | `/api/sites/:id` | Modifier un site |

### Interventions

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/interventions` | Consulter ses interventions |
| POST | `/api/interventions` | Créer une intervention |
| GET | `/api/interventions/:id` | Consulter une intervention |
| GET | `/api/interventions/proches` | Rechercher à proximité |
| PATCH | `/api/interventions/:id/prise-en-charge` | Accepter une intervention |
| PATCH | `/api/interventions/:id/statut` | Modifier le statut |
| POST | `/api/interventions/:id/notes` | Ajouter une note |

### Techniciens

| Méthode | Endpoint | Description |
|---|---|---|
| PATCH | `/api/techniciens/me/position` | Enregistrer sa position |
| PATCH | `/api/techniciens/me/disponibilite` | Modifier sa disponibilité |

### Statistiques

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/statistiques/secteurs` | Consulter les statistiques par secteur |

### Authentification des requêtes

Les endpoints protégés nécessitent un token JWT transmis dans l'en-tête HTTP :

```http
Authorization: Bearer <TOKEN>
```

### Codes HTTP

| Code | Signification |
|---|---|
| 200 | Requête réussie |
| 201 | Ressource créée |
| 400 | Données invalides |
| 401 | Authentification requise ou invalide |
| 403 | Accès interdit |
| 404 | Ressource introuvable |
| 409 | Conflit avec une règle métier |
| 500 | Erreur interne du serveur |

## 12. Statistiques et tableau de bord

Le tableau de bord client permet de suivre les interventions à travers différents indicateurs :

- Nombre total d'interventions.
- Nombre d'interventions terminées.
- Répartition des interventions par statut.
- Statistiques par secteur.
- Durée moyenne de résolution des interventions clôturées.

Les statistiques par secteur reposent sur les agrégations MongoDB.

## 13. Tests unitaires

Les tests sont réalisés avec Jest en utilisant des mocks pour isoler la logique métier des services.

### Exécuter les tests

```bash
docker compose exec backend npm test
```

### Afficher les résultats détaillés

```bash
docker compose exec backend npx jest --verbose
```

### Générer le rapport de couverture

```bash
docker compose exec backend npx jest --coverage
```

### Résultats obtenus

| Suite de tests | Tests réussis |
|---|---:|
| AuthService | 3/3 |
| InterventionService | 16/16 |
| TechnicienService | 8/8 |
| **Total** | **27/27** |

```text
Test Suites: 3 passed, 3 total
Tests:       27 passed, 27 total
Snapshots:   0 total
Time:        1.338 s
```

### Couverture du code

| Élément | Couverture des lignes |
|---|---:|
| AuthService | 77,77 % |
| InterventionService | 69,60 % |
| TechnicienService | 100 % |
| Ensemble des services | 74,07 % |
| Couverture globale | 67,20 % |

### Principaux scénarios testés

- Authentification valide et invalide.
- Création d'une intervention.
- Prise en charge valide.
- Refus d'un technicien indisponible.
- Refus d'un technicien possédant une mission active.
- Validation du rayon de recherche.
- Transitions de statut autorisées et interdites.
- Ajout de notes.
- Refus d'ajout de notes après clôture.
- Validation des coordonnées géographiques.
- Gestion de la disponibilité.

Les tests unitaires utilisent des repositories mockés. Les opérations géographiques réelles et les accès concurrents à MongoDB nécessitent des tests d'intégration complémentaires.

## 14. Gestion du projet

Le projet est organisé avec Jira selon une approche Agile.

Les fonctionnalités sont réparties en Epics, User Stories et tâches techniques.

**Espace Jira :**

https://wakhidirazane.atlassian.net/browse/GEO

### Stratégie Git

Le développement repose sur les branches suivantes :

| Branche | Rôle |
|---|---|
| `main` | Version finale stable |
| `develop` | Intégration des fonctionnalités |
| `feature/client` | Développement de l'espace client |
| `feature/technicien` | Développement de l'espace technicien |

Les commits sont associés aux tickets Jira pour assurer la traçabilité du développement.

## 15. Perspectives d'amélioration

- Tests d'intégration avec MongoDB.
- Tests end-to-end.
- Notifications en temps réel.
- Calcul des itinéraires routiers.
- Export des statistiques.
- Déploiement en production.

## 16. Auteur

**Razane Wakhidi**

Projet individuel de développement Full Stack.

**GeoAssist — 2026**