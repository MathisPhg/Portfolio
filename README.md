# Installation

## Prérequis

- Docker Desktop
- Node.js et npm

## 1. Démarrer MySQL avec Docker

Depuis la racine du projet, exécuter :

```bash
cd Database
docker compose up -d
docker compose ps
```

La commande `docker compose ps` doit afficher les conteneurs `db` et `pma` avec
un état actif.

- MySQL est accessible sur le port local `6033` (modifiable depuis `Database/docker-compose.yml`)
- phpMyAdmin est disponible sur http://localhost:8081

## 2. Importer la base de données

1. Ouvrir http://localhost:8081
2. Se connecter avec :
   - Serveur : `db`
   - Utilisateur : `root`
   - Mot de passe : `root`
3. Cliquer sur **Nouvelle base de données**
4. Sélectionner votre nouvelle base, puis ouvrir l'onglet **Importer**
5. Importer le fichier `Database/Database.sql`

Vous pouvez ensuite sélectionner **Interroger** pour vérifier que les tables
ont été créées.

## 3. Configurer la connexion du backend

Créer un fichier `.env` à la racine du dossier `backend` avec les valeurs suivantes :

```env
DB_HOST=localhost
DB_USER=
DB_PASSWORD=
DB_NAME=
DB_PORT=6033
```

## 4. Installer les dépendances

Depuis la racine du projet, installer les dépendances du backend et du frontend :

```bash
cd backend
npm install

cd ../frontend
npm install
```

## 5. Lancer l'application

Dans deux terminaux distincts :

```bash
# Terminal 1 - backend
cd backend
npm run dev
```

```bash
# Terminal 2 - frontend
cd frontend
npm run dev
```

Le frontend est normalement accessible sur http://localhost:5173 et le backend
sur http://localhost:3000.
    
# Les Routes

## Route faite

Category :
- **GET /** Récupère tout
- **GET /:id** Récupère 1 Category a partir de l'id
- **POST /** Crée une Category
- **PUT /:id** Modifie une Category
- **DELETE /:id** Supprime une Category

Message :
- **GET /** Récupère tout
- **GET /:id** Récupère 1 Message a partir de l'id
- **GET /search?q=:recherche&page=:page** Recherche des Messages
- **POST /** Envoie un Message depuis le formulaire de Contact
- **DELETE /:id** Supprime un Message

Picture :
- **GET /** Récupère tout

Profil :
- **GET /** Récupère tout
- **PUT /** Modifie le Profil

Project :
- **GET /** Récupère tout

Skill :
- **GET /** Récupère tout

User :
- **GET /** Récupère tout


## Route à faire 

Category :

Message :

Picture :
- **GET /:id** Récupère 1 Picture a partir de l'id
- **GET /project/:id** Récupère les Pictures d'un Project
- **POST /** Ajoute une Picture à un Project
- **PUT /:id** Modifie une Picture
- **DELETE /:id** Supprime une Picture

Profil :
- **GET /:id** Récupère 1 Profil à partir de l'id
- **PUT /:id** Modifie le Profil

Project :
- **GET /:id** Récupère 1 Project a partir de l'id
- **GET /category/:id** Récupère les Projects d'une Category
- **GET /search?q=:recherche** Recherche des Projects par nom ou description
- **POST /** Crée un Project
- **PUT /:id** Modifie un Project
- **DELETE /:id** Supprime un Project

Skill :
- **GET /:id** Récupère 1 Skill à partir de l'id
- **GET /:id/projects** Récupère les Projects associés à une Skill
- **POST /** Crée une Skill
- **PUT /:id** Modifie une Skill
- **DELETE /:id** Supprime une Skill

User :
- **GET /:id** Récupère 1 User à partir de l'id
- **GET /search?q=:recherche** Recherche des Users
- **POST /** Crée un User
- **PUT /:id** Modifie un User
- **DELETE /:id** Supprime un User

Authentification :
- **POST /login** Connecte un administrateur
- **POST /logout** Déconnecte l'utilisateur
- **GET /me** Récupère l'utilisateur connecté



# Contenue Prevue des page

## Page Profil
- Nom Prenom
- Description
- Photo
- CV
- Compétences
- CTA "voir mes projet" / "Me contacter"

## Project

- Une barre de recherche
- Un bouton filtre qui filtre les compétences et catégorie
- Liste des projets
- Chaque projet a une page détail avec des image et une description

### Les Catégories

- Une catégorie par experience (Stage/alternance/école)
- Type de projet (exemple: Application gestion / backend / frontend)


## Contact

Un simple formulaire avec :
- Un champs "Nom" (Nom de l'envoyeur)
- Un champs "Email" (Email de l'envoyeur)
- Un champs "Objet"
- Un champs "Message"
- Un bouton "envoyer"

## Connexion

- Un champs "Nom d'utilisateur"
- Un champs "Mots de passe"

## dashboard

Les mêmes pages mais avec un Bouton "Edit" qui ouvre un Pop-Up avec les Parametre de modification

dans la page projet le bouton sera sur chaque projet afficher et leur page détaille et pour les filtre le bouton sera sur le pop-up de selection des filtresé

Pour les texte il y aura un éditeur de texte enrichi