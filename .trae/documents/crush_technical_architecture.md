## 1. Architecture design

```mermaid
graph TD
    A[React Native App] --> B[Expo SDK]
    B --> C[Flask Backend API]
    C --> D[Ollama LLaVA 7B]
    
    subgraph "Mobile Frontend"
        A
        B
    end
    
    subgraph "Backend Services"
        C
        D
    end
    
    subgraph "Local Storage"
        E[AsyncStorage]
    end
    
    A --> E
```

## 2. Technology Description

- **Frontend**: React Native + Expo SDK 54 + TypeScript
- **Navigation**: @react-navigation/native + @react-navigation/stack
- **Image Picker**: expo-image-picker
- **Local Storage**: @react-native-async-storage/async-storage
- **HTTP Client**: Axios
- **Backend**: Python Flask + Flask-CORS
- **AI Model**: Ollama LLaVA 7B (local)
- **Initialization Tool**: create-expo-app

## 3. Route definitions

| Route | Purpose |
|-------|---------|
| / | Écran principal - upload et analyse |
| /results | Écran résultats - affichage des openers |
| /history | Écran historique - analyses passées |

## 4. API definitions

### 4.1 Core API

**Analyse d'image**
```
POST /analyze
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| image | string | true | Image en base64 |
| context | string | false | Contexte additionnel |
| tone | string | true | Ton choisi (fun/flirt/serious) |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| success | boolean | Statut de la requête |
| openers | object | Object avec 3 openers |

Example
```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
  "context": "Photo de vacances à la plage",
  "tone": "fun"
}
```

**Health check**
```
GET /health
```

Response:
```json
{
  "status": "healthy"
}
```

## 5. Server architecture diagram

```mermaid
graph TD
    A[Client Mobile] --> B[Flask API Layer]
    B --> C[Ollama Service]
    C --> D[LLaVA Model]
    
    subgraph "Flask Server"
        B
        E[Error Handling]
        F[Request Validation]
    end
    
    subgraph "AI Service"
        C
        D
    end
```

## 6. Data model

### 6.1 Data model definition

```mermaid
erDiagram
    ANALYSIS_HISTORY {
        string id PK
        string image_uri
        string tone
        string context
        object openers
        datetime timestamp
    }
```

### 6.2 Data Definition Language

**AsyncStorage Structure (Local)**
```javascript
// Clé de stockage : '@crush_analysis_history'
// Structure des données :
{
  "analyses": [
    {
      "id": "uuid-v4",
      "imageUri": "file://path/to/image.jpg",
      "tone": "fun|flirt|serious",
      "context": "texte optionnel",
      "openers": {
        "comment": "texte du commentaire",
        "story_reply": "texte de la réponse story",
        "dm": "texte du DM"
      },
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 6.3 Configuration app.json

```json
{
  "expo": {
    "name": "CRUSH!",
    "slug": "crush-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#FF6B9D"
    },
    "ios": {
      "supportsTablet": false,
      "bundleIdentifier": "com.crushapp.crush",
      "buildNumber": "1.0.0"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FF6B9D"
      },
      "package": "com.crushapp.crush",
      "versionCode": 1
    },
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "L'app a besoin d'accéder à tes photos pour analyser les stories Instagram/TikTok."
        }
      ]
    ]
  }
}
```

### 6.4 Dependencies package.json

```json
{
  "dependencies": {
    "expo": "~54.0.0",
    "react-native": "0.72.6",
    "react": "18.2.0",
    "@react-navigation/native": "^6.1.9",
    "@react-navigation/stack": "^6.3.20",
    "expo-image-picker": "~14.3.2",
    "@react-native-async-storage/async-storage": "1.18.2",
    "axios": "^1.6.2"
  }
}
```