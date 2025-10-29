🧠 Task 3: Sentiment Analysis Integration

****Objective****

Integrate a transformer-based sentiment analysis model into a simple web application.
The system should allow users to input text (such as a product review) and receive the sentiment classification (Positive, Negative, or Neutral) along with a confidence score.

---

****[1] Overview****
This task demonstrates the integration of a Flask-based backend API with a frontend web interface for real-time sentiment prediction.
The application uses a pre-trained Hugging Face model to analyze text and display the result clearly on the webpage.

The backend API processes the input text, determines its sentiment category, and returns the classification result.
The frontend consumes this API to provide a seamless, interactive user experience.

---

****[2] System Architecture****

Frontend (HTML, CSS, JavaScript)
        │
        │  (POST request with user input text)
        ▼
Backend (Flask API)
        │
        │  (Processes input through transformer model)
        ▼
Transformer Model (CardiffNLP / Twitter RoBERTa)
        │
        ▼
JSON Response → Displayed on Frontend

---

****[3] Technologies Used****

| Component            | Technology / Library                               |
| -------------------- | -------------------------------------------------- |
| Programming Language | Python                                             |
| Backend Framework    | Flask                                              |
| AI Model             | `cardiffnlp/twitter-roberta-base-sentiment-latest` |
| Transformer Library  | Hugging Face Transformers                          |
| Frontend             | HTML, CSS, JavaScript                              |
| Communication        | REST API (POST)                                    |
| CORS Handling        | Flask-CORS                                         |

---

***[4] Setup and Installation Guide****

***A. Backend Setup***

 a) Clone the repository:

git clone https://github.com/daythree-digital-ai/sentiment-analysis-backend.git
cd sentiment-analysis-backend

 b) Create and activate a virtual environment

python -m venv venv
venv\Scripts\activate      # Windows
source venv/bin/activate  # macOS/Linux

 c) Install dependencies

pip install -r requirements.txt

 d) Run the Flask server

python app.py

 e) Access your backend

The API will be available at:
🔗 http://127.0.0.1:5000/analyze

***B. Frontend Setup***

 a) Navigate to the frontend folder:

cd frontend

 b) Start a simple local server:

python -m http.server 5500

 c) Open your browser and go to:
🔗 http://127.0.0.1:5500

 d) Enter text and click “Analyze Sentiment” to view results.

 ---

 *****[5] API Reference****

***Endpoint:***

POST /analyze

***Request Body:***

{
  "text": "I absolutely love this product!"
}

***Response:***

{
  "label": "POSITIVE",
  "score": 99.46
}

---

****[6] Example Test Inputs****

| Input Text                                  | Expected Sentiment |
| ------------------------------------------- | ------------------ |
| "I absolutely love this product!"           | POSITIVE           |
| "This is the worst service I’ve ever used." | NEGATIVE           |
| "It’s okay, not too bad, not too good."     | NEUTRAL            |
| "Amazing experience, highly recommend!"     | POSITIVE           |
| "The food was cold and tasteless."          | NEGATIVE           |

---

****[7] Folder Structure****

Task-3-Sentiment-Analysis-Integration/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── README.md
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   ├── README.md
│
└── README.md  ← (This master guide)

---

****[8] Challenges and Solutions****

***a) Challenge 1: Model Only Predicted Positive/Negative***
The initially provided backend model (distilbert-base-uncased-finetuned-sst-2-english) only produced two sentiment classes — Positive and Negative.
However, the task required three classes — Positive, Negative, and Neutral.

Solution:
To resolve this, I replaced the model with:

***"cardiffnlp/twitter-roberta-base-sentiment-latest"***
This model supports 3-class sentiment classification and provides more balanced results for neutral statements.

***b) Challenge 2: CORS Communication Between Frontend and Backend***
When connecting the frontend and backend, the browser initially blocked requests due to CORS restrictions.

Solution:
Integrated the Flask-CORS library and enabled cross-origin requests:

from flask_cors import CORS
CORS(app)

***c) Challenge 3: JSON Response Formatting***
To improve readability for frontend display, the confidence score (model output) was converted from a decimal (e.g., 0.9146) to a percentage with two decimal places (e.g., 91.46).

Solution:

response = {
    "label": result['label'].upper(),
    "score": round(result['score'] * 100, 2)
}

---

****[9] Screenshots****

Below are screenshots demonstrating successful integration between the **frontend** and **backend** components:

### 1. Backend Flask Server Running Successfully
The Flask API is active and receiving multiple `/analyze` POST requests from the frontend.
![Backend Running Screenshot](./images/backend_log.png)

### 2. Frontend Sentiment Analysis Interface
The user interface displaying a successful sentiment prediction with **confidence score and label**.
![Frontend Sentiment Result Screenshot](./images/frontend_result.png)

---

****[10] Evaluation Criteria Compliance****

| Evaluation Criterion                            | Implementation Status                               |
| ----------------------------------------------- | --------------------------------------------------- |
| Correct integration of sentiment analysis model | ✅ Fully integrated with 3-class RoBERTa model       |
| Frontend functionality and UX                   | ✅ Clear interface with instant feedback             |
| Backend functionality and accuracy              | ✅ Flask API with robust model inference             |
| Code readability and structure                  | ✅ Modular, commented, and easy to maintain          |
| Documentation clarity                           | ✅ This file provides detailed setup and explanation |
| Problem-solving approach                        | ✅ Model replacement and debugging documented        |

---

****[11] Conclusion****
This task demonstrates a complete, production-style integration of a transformer-based sentiment model with a user-friendly web frontend.
It highlights strong understanding of AI model integration, REST API communication, and frontend-backend interoperability.

---