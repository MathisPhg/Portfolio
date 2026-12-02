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