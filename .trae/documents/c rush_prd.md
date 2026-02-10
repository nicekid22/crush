## 1. Product Overview
CRUSH est une application mobile qui analyse les photos et screenshots Instagram/TikTok pour générer des réponses personnalisées et engageantes. L'app aide les utilisateurs à créer des commentaires, réponses de story et messages privés adaptés au contexte et au ton choisi.

Problème résolu : Aider les utilisateurs à engager des conversations intéressantes sur les réseaux sociaux avec des réponses personnalisées basées sur le contenu visuel.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Utilisateur | No registration required | Upload photos, analyze content, view history |

### 2.2 Feature Module
L'application CRUSH comprend les écrans essentiels suivants :
1. **Écran principal** : upload photo/screenshot, sélection du ton, contexte additionnel
2. **Écran résultats** : affichage des 3 openers générés (commentaire, story, DM)
3. **Écran historique** : consultation des analyses précédentes

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Écran principal | Upload photo | Permettre l'upload de photo depuis galerie ou capture d'écran |
| Écran principal | Sélection ton | 3 boutons contextuels : Fun, Flirt, Sérieux |
| Écran principal | Contexte additionnel | Champ texte optionnel pour préciser le contexte |
| Écran principal | Bouton analyser | Déclencher l'analyse via API backend |
| Écran résultats | Commentaire public | Afficher l'opener pour commenter publiquement |
| Écran résultats | Réponse story | Afficher l'opener pour répondre en story |
| Écran résultats | Premier DM | Afficher l'opener pour premier message privé |
| Écran résultats | Copier | Permettre de copier chaque opener |
| Écran historique | Liste analyses | Afficher l'historique des analyses locales |

## 3. Core Process
**Flux utilisateur principal :**
1. Utilisateur arrive sur l'écran principal
2. Upload une photo/screenshot
3. Sélectionne le ton (Fun/Flirt/Sérieux)
4. Ajoute du contexte optionnel
5. Clique sur "Analyser"
6. Voir les résultats avec les 3 openers
7. Peut copier les réponses souhaitées
8. Accès à l'historique des analyses

```mermaid
graph TD
    A[Écran Principal] --> B[Upload Photo]
    B --> C[Sélection Ton]
    C --> D[Contexte Optionnel]
    D --> E[Bouton Analyser]
    E --> F[Appel API Backend]
    F --> G[Écran Résultats]
    G --> H[Copier Openers]
    G --> I[Historique]
```

## 4. User Interface Design

### 4.1 Design Style
- **Couleurs primaires** : Gradient rose/violet (#FF6B9D → #C837AB)
- **Style des boutons** : Rounded corners, ombres subtiles
- **Police** : Sans-serif moderne, tailles 14-18px
- **Layout** : Card-based avec espacement généreux
- **Icônes** : Style emoji moderne, couleurs vibrantes

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Écran principal | Upload zone | Zone de drop drag-and-drop, bouton galerie, fond gradient subtile |
| Écran principal | Boutons ton | 3 boutons ronds avec icônes, état actif avec animation |
| Écran principal | Champ contexte | TextInput avec placeholder animé, bordure colorée au focus |
| Écran résultats | Cards openers | 3 cards empilées avec animations slide-in, boutons copier |
| Écran historique | Liste items | Cards horizontaux avec photo miniature et date |

### 4.3 Responsiveness
Mobile-first design avec optimisation pour iOS et Android. Interface adaptative pour différentes tailles d'écran.

### 4.4 Animations
- Transitions fluides entre écrans
- Animations de chargement pendant l'analyse
- Micro-interactions sur les boutons
- Slide-in des résultats