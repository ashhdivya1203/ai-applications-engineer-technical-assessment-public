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
    text = request.json.get('text')
    if not text:
        return jsonify({"error": "No text provided"}), 400

    # Perform sentiment analysis
    result = sentiment_analyzer(text)[0]

    # Format response with clear sentiment label and confidence
    response = {
        "label": result['label'].upper(),
        "score": round(result['score'] * 100, 2)
    }

    return jsonify(response)

if __name__ == '__main__':
    app.run(debug=True)
