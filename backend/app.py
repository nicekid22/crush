from flask import Flask, request, jsonify
from flask_cors import CORS
import ollama
import base64
import os
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

TONE_PROMPTS = {
    'fun': "drôle, léger, avec de l'humour subtil",
    'flirt': "charmant, subtil, intéressé romantiquement sans être lourd",
    'serious': "authentique, intéressé, respectueux et mature",
}

@app.route('/health', methods=['GET'])
def health():
    try:
        models = ollama.list()
        return jsonify({
            "status": "healthy",
            "ollama_available": True,
            "models": [m['name'] for m in models.get('models', [])]
        }), 200
    except Exception as e:
        logger.error(f"Health check failed: {str(e)}")
        return jsonify({
            "status": "unhealthy",
            "error": str(e)
        }), 500

@app.route('/analyze', methods=['POST'])
def analyze_photo():
    try:
        if not request.json:
            return jsonify({"success": False, "error": "No JSON data provided"}), 400

        data = request.json
        image_b64 = data.get('image')
        context = data.get('context', '')
        tone = data.get('tone', 'fun')

        if not image_b64:
            return jsonify({"success": False, "error": "No image provided"}), 400

        if tone not in TONE_PROMPTS:
            tone = 'fun'

        logger.info(f"Analyzing photo with tone: {tone}, context: {context[:50] if context else 'none'}")

        if ',' in image_b64:
            image_b64 = image_b64.split(',')[1]

        tone_description = TONE_PROMPTS[tone]

        prompt = f"""Analyse cette photo Instagram/TikTok/Facebook en détail.

{"Contexte additionnel : " + context if context else "Pas de contexte additionnel fourni."}

Ton style d'accroche : {tone_description}

Ta mission : Générer exactement 3 accroches courtes (MAXIMUM 15 mots chacune) pour :
1. Un commentaire public sous le post Instagram
2. Une réponse en story DM (plus décontractée)
3. Un premier message privé froid (pour initier la conversation)

RÈGLES STRICTES :
- Sois {tone_description}
- Référence quelque chose de SPÉCIFIQUE dans l'image (lieu, activité, objet, mood)
- ÉVITE les compliments génériques ("tu es belle", "nice pic")
- Pose une question ou crée de l'engagement
- Sois authentique et naturel
- Maximum 15 mots par accroche
- Pas d'emojis excessifs (max 1 par accroche)

FORMAT DE RÉPONSE EXACT (respecte ce format à la lettre) :
COMMENT: [ton accroche pour commentaire public]
STORY: [ton accroche pour réponse story]
DM: [ton accroche pour premier DM]

N'ajoute RIEN d'autre que ces 3 lignes."""

        logger.info("Calling Ollama LLaVA model...")
        response = ollama.chat(
            model='llava:7b',
            messages=[{
                'role': 'user',
                'content': prompt,
                'images': [image_b64]
            }],
            options={
                'temperature': 0.7,
                'top_p': 0.9,
            }
        )

        response_text = response['message']['content']
        logger.info(f"Ollama response: {response_text}")

        openers = {
            'comment': '',
            'story_reply': '',
            'dm': ''
        }

        lines = [l.strip() for l in response_text.split('\n')]
        for line in lines:
            if line.startswith('COMMENT:'):
                openers['comment'] = line.replace('COMMENT:', '').strip()
            elif line.startswith('STORY:'):
                openers['story_reply'] = line.replace('STORY:', '').strip()
            elif line.startswith('DM:'):
                openers['dm'] = line.replace('DM:', '').strip()

        if not all(openers.values()):
            logger.warning("Incomplete openers, using fallback parsing")
            sentences = [s.strip() for s in response_text.split('.') if s.strip()]
            if len(sentences) >= 3:
                openers = {
                    'comment': sentences[0] + '.',
                    'story_reply': sentences[1] + '.',
                    'dm': sentences[2] + '.',
                }

        logger.info(f"Generated openers: {openers}")

        return jsonify({
            'success': True,
            'openers': openers
        }), 200

    except ollama.ResponseError as e:
        logger.error(f"Ollama error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'AI model error. Please try again.'
        }), 500

    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        return jsonify({
            'success': False,
            'error': f'Server error: {str(e)}'
        }), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
