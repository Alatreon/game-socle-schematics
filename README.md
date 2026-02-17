# Game Socle Schematics

Générateur de projets de jeux mobiles basé sur Ionic/Angular avec Capacitor.

## Fonctionnalités incluses

- Menu principal (Continuer, Nouvelle partie, Charger, Options)
- Sauvegarde JSON persistante (Capacitor Preferences)
- Thème clair/sombre
- Traductions FR/EN (ngx-translate)
- Système audio (sons + musique)
- Modale de confirmation
- Gestion des niveaux (locked/unlocked/completed)

## Prérequis

- Node.js 18+
- npm ou yarn
- Angular CLI : `npm install -g @angular/cli`
- Ionic CLI : `npm install -g @ionic/cli`
- Schematics CLI : `npm install -g @angular-devkit/schematics-cli`

## Installation
```bash
# Cloner le repository
git clone game-socle-schematics
cd game-socle-schematics

# Installer les dépendances
npm install

# Compiler le schematic
npm run build

# Lier le package globalement
npm link
```

## Utilisation

### Créer un nouveau projet
```bash
cd src\game-socle-schematics
schematics game-socle-schematics:game-socle-schematics nom-application --app-title="Titre de L'application" --default-language=fr
```

### Options disponibles

| Option               | Description                      | Valeurs    | Défaut   |
|----------------------|----------------------------------|------------|----------|
| `name`               | Nom du projet (dossier)          | string     | *requis* |
| `--app-title`        | Titre affiché dans l'application | string     | *requis* |
| `--default-language` | Langue par défaut                | `fr`, `en` | `fr`     |


### Lancer le projet généré
```bash
cd nom-application
npm install
ionic serve
```

## Structure du projet généré
```
mon-jeu/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   └── game-data.model.ts     # Modèles de données
│   │   │   └── services/
│   │   │       ├── audio.service.ts       # Gestion audio
│   │   │       ├── game.service.ts        # Logique de jeu
│   │   │       └── storage.service.ts     # Persistance JSON
│   │   ├── home/                          # Menu principal
│   │   ├── pages/
│   │   │   ├── game/                      # Page de jeu
│   │   │   ├── load-game/                 # Charger partie
│   │   │   ├── new-game/                  # Nouvelle partie
│   │   │   └── settings/                  # Options
│   │   └── shared/
│   │       └── components/
│   │           └── confirm-modal/         # Modale confirmation
│   ├── assets/
│   │   ├── audio/                         # Sons et musiques
│   │   └── i18n/                          # Traductions
│   └── theme/
│       └── variables.scss                 # Variables CSS
├── angular.json
├── capacitor.config.ts
├── ionic.config.json
├── package.json
└── tsconfig.json
```

## Développement du schematic

### Modifier le schematic

1. Éditer les fichiers dans `src/game-socle-schematics/`
2. Recompiler : `npm run build`
3. Tester : `schematics .:game-socle-schematics test --app-title="Test"`

### Mettre à jour les templates

Les fichiers templates sont dans `src/game-socle-schematics/files/`. Après modification du projet `game-socle` original, copier les fichiers mis à jour ici.

## Licence

MIT