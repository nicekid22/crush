# CRUSH! Backend API

Backend Flask pour l'app CRUSH! - Analyse de photos Instagram/TikTok avec IA.

## Setup local

```bash
pip install -r requirements.txt
ollama pull llava:7b
python app.py
```

## Endpoints

- GET /health
- POST /analyze

Body de POST /analyze:
```json
{ "image": "data:image/jpeg;base64,...", "context": "string", "tone": "fun|flirt|serious" }
```

## Deploy sur Render.com

1. Push sur GitHub
2. Render.com → New Web Service
3. Connecter le repo
4. Déploiement automatique activé
