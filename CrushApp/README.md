# CRUSH! - Dating Assistant IA

Application mobile React Native + Expo qui analyse les photos Instagram/TikTok pour générer des accroches personnalisées.

## Fonctionnalités

- 📸 **Upload de photos** depuis la galerie ou la caméra
- 🎨 **3 styles de ton** : Fun, Flirt, Sérieux
- 🤖 **IA intelligente** qui analyse visuellement les images
- 💬 **3 types d'openers** : Commentaire public, Réponse story, Premier DM
- 📱 **Interface moderne** avec animations fluides
- 💾 **Historique local** pour sauvegarder les analyses
- 📊 **Analytics** pour tracker l'utilisation

## Structure du projet

```
CrushApp/
├── src/
│   ├── screens/          # Écrans principaux
│   ├── components/       # Composants réutilisables
│   ├── services/         # API, Storage, Analytics
│   ├── types/           # Types TypeScript
│   ├── constants/       # Couleurs, configuration
│   └── utils/           # Utilitaires
├── assets/              # Images et icônes
└── App.tsx             # Point d'entrée
```

## Installation

```bash
cd CrushApp
npm install
```

## Lancement

```bash
# Développement
npm start

# iOS (nécessite un Mac)
npm run ios

# Android
npm run android

# Web
npm run web
```

## Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine :

```
API_URL=https://crush-backend-api.onrender.com
```

### Permissions

L'application nécessite les permissions suivantes :
- **Photos** : Pour sélectionner des images depuis la galerie
- **Caméra** : Pour prendre des photos
- **Clipboard** : Pour copier les openers

## Utilisation

1. **Premier lancement** : L'écran d'onboarding s'affiche
2. **Upload photo** : Sélectionnez une photo Instagram/TikTok
3. **Choix du style** : Fun 😄, Flirt 😍, ou Sérieux 💼
4. **Contexte optionnel** : Ajoutez des détails sur la personne
5. **Analyse** : L'IA génère 3 openers personnalisés
6. **Copie** : Copiez l'opener de votre choix
7. **Historique** : Retrouvez vos analyses précédentes

## Stack technique

- **React Native** avec Expo SDK 54
- **TypeScript** pour la sécurité des types
- **React Navigation** pour la navigation
- **Expo Image Picker** pour la sélection d'images
- **Expo Linear Gradient** pour les dégradés
- **AsyncStorage** pour le stockage local
- **Axios** pour les appels API

## API Backend

L'application communique avec un backend Flask qui :
- Utilise Ollama + LLaVA 7B pour l'analyse d'images
- Génère 3 openers personnalisés selon le contexte
- Supporte les images en base64
- Implémente un système de cache

## Design

- **Palette de couleurs** : Gradient rose/violet (#FF6B9D → #C837AB)
- **Style** : Moderne, fun, adapté à la Gen Z
- **Animations** : Transitions fluides et feedbacks haptiques
- **Responsive** : Adapté aux différentes tailles d'écran

## Développement

### Ajouter une nouvelle fonctionnalité

1. Créez le composant dans `src/components/`
2. Ajoutez les types dans `src/types/`
3. Implémentez la logique dans `src/services/`
4. Intégrez dans l'écran approprié

### Tester

```bash
# Tests unitaires
npm test

# Tests E2E (si configurés)
npm run test:e2e
```

## Déploiement

### Build iOS

```bash
eas build -p ios
```

### Build Android

```bash
eas build -p android
```

### Publication sur les stores

1. Configurez EAS (Expo Application Services)
2. Suivez les guides officiels pour l'App Store et Google Play

## Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité
3. Commitez vos changements
4. Push vers la branche
5. Ouvrez une Pull Request

## Licence

MIT License - voir le fichier LICENSE pour plus de détails.

## Support

Pour toute question ou problème, ouvrez une issue sur GitHub.