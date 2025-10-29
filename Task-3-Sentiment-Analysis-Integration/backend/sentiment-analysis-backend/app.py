from flask import Flask, request, jsonify
from transformers import pipeline
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load a model that supports 3 sentiment classes (positive, neutral, negative)
sentiment_analyzer = pipeline(
    "sentiment-analysis",
    model="cardiffnlp/twitter-roberta-base-sentiment-latest"
)

@app.route('/analyze', methods=['POST'])
def analyze_sentiment():
    # Safely parse JSON
    data = request.get_json(silent=True)
    if not data or 'text' not in data:
        return jsonify({"error": "No text provided"}), 400

    text = data.get('text', '')
    if not isinstance(text, str) or text.strip() == "":
        return jsonify({"error": "Text must be a non-empty string"}), 400

    try:
        # Perform sentiment analysis
        result = sentiment_analyzer(text)[0]
    except Exception as e:
        # Return a 500 with a helpful message (don't return internal stack traces in production)
        return jsonify({"error": "Sentiment analysis failed", "details": str(e)}), 500

    # Normalize label and ensure score is a plain float (0.0 - 1.0)
    label = result.get('label', '')
    if isinstance(label, str):
        label = label.upper()
    else:
        label = str(label).upper()

    raw_score = result.get('score', 0.0)
    try:
        score = float(raw_score)
    except Exception:
        # Fallback to 0.0 if conversion fails
        score = 0.0

    # Return a list containing the sentiment object to match the task example
    response = {
        "label": label,
        "score": score
    }

    return jsonify([response]), 200

if __name__ == '__main__':
    app.run(debug=True)
