## Tech Stack

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)

# GeoAssist

## 1. Présentation du projet

**GeoAssist** est une application web destinée à faciliter la gestion et le suivi des interventions techniques.

L'objectif est de permettre aux utilisateurs de gérer leurs interventions et de faciliter l'organisation du travail des techniciens, notamment grâce à la localisation et au calcul des distances.

## 2. Technologies utilisées

### Frontend
- React
- Vite
- JavaScript
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (prévu pour l'authentification)
- bcryptjs (prévu pour le hachage des mots de passe)

### Outils
- Git et GitHub
- Docker et Docker Compose
- ESLint et Prettier
- Jest

## 3. Architecture du projet

Le projet est organisé en deux parties principales :

```text
GeoAssist/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── front/
│   ├── src/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── .gitignore
```

## 4. Backend

Le backend repose sur Express.js et suit une organisation séparant les responsabilités :

- **config** : configuration de la base de données.
- **models** : modèles de données MongoDB.
- **repositories** : accès aux données.
- **services** : logique métier.
- **controllers** : traitement des requêtes HTTP.
- **routes** : définition des endpoints.
- **middlewares** : traitements intermédiaires.
- **utils** : fonctions utilitaires.

### Configuration actuelle

- Initialisation de l'application Express.
- Activation de CORS.
- Configuration de `express.json()`.
- Connexion à MongoDB avec Mongoose.
- Démarrage du serveur après la connexion à la base de données.

### Endpoint disponible

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Vérifier que l'API fonctionne |

Exemple de réponse :

```json
{
  "message": "GeoAssist API is running"
}
```

## 5. Frontend

Le frontend utilise React avec Vite.

Les premières configurations comprennent :
- Initialisation de l'application React.
- Configuration du point d'entrée `main.jsx`.
- Configuration du composant principal `App.jsx`.
- Installation d'Axios pour les communications HTTP.
- Configuration de l'URL de l'API via une variable d'environnement.

## 6. Base de données

Le projet utilise **MongoDB** comme système de gestion de base de données.

La connexion est configurée dans :

```text
backend/src/config/db.js
```

Mongoose est utilisé pour établir la connexion entre le backend et MongoDB.

## 7. Variables d'environnement

Les variables d'environnement sont séparées entre le frontend et le backend.

### Backend — `backend/.env.example`

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://mongo:27017/geoassist
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
```

### Frontend — `front