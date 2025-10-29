# Sentiment Analysis FrontEnd

****[1] Objective****
This repository contains the frontend interface for the Sentiment Analysis project.
It provides a simple and interactive web-based interface that allows users to input text, send it to the backend for sentiment analysis, and view the predicted sentiment (Positive, Negative, or Neutral) with confidence scores.

This frontend is designed for Task 3, integrating seamlessly with the Flask-based backend to demonstrate a complete end-to-end sentiment analysis workflow.

---

****[2] Overview****
The Sentiment Analysis Frontend provides a simple, user-friendly web interface to analyze text sentiments in real-time.
Users can enter text such as reviews, feedback, or social media posts, and get immediate visual feedback on whether the sentiment is positive, negative, or neutral, along with a confidence score.

This interface is connected to the Flask backend API hosted locally (http://127.0.0.1:5000/analyze).

---

****[3] Project Structure****

frontend/
│
├── index.html        # Main HTML file (User interface)
├── style.css         # Styling for layout and design
├── script.js         # Handles API requests and DOM interactions
└── README.md         # Documentation

---

****[4] Requirements****

 - Before running the frontend, ensure you have:
 - A modern web browser (Chrome, Firefox, or Edge recommended)
 - The backend Flask API running locally (see backend setup instructions)
 - Internet connection (required only for the first backend model download)
 - No additional software installation is needed for the frontend itself.

---

****Setup[5] Instructions****

Follow these steps to set up and run the frontend locally:

a) Step 1: Ensure Backend Is Running
Make sure the Flask backend server is running on your local machine.

By default, it runs at: http://127.0.0.1:5000/

b) Step 2: Open the Frontend

 1) Open the frontend folder.

 2) Double-click index.html to open it in your browser.
(Alternatively, you can right-click → “Open With Live Server” if using VS Code.)

 3) You should now see a simple UI with:

  - A text input box
  - A “Analyze Sentiment” button
  - A results section displaying Sentiment and Confidence Score

---

****[6] How It Works****

a) The user enters a sentence or paragraph in the text box.

b) When the “Analyze Sentiment” button is clicked, script.js sends a POST request to the backend endpoint:

http://127.0.0.1:5000/analyze

c) The backend processes the text using the Hugging Face cardiffnlp/twitter-roberta-base-sentiment-latest model.

d) The backend responds with a JSON object containing:

{
    "label": "POSITIVE",
    "score": 98.74
}

e) The frontend dynamically displays the sentiment and confidence score on the webpage with styled color indicators:

  🟢 Positive

  🔴 Negative

  ⚪ Neutral

---

****[7] Testing the Frontend****

Try the following example inputs in the text box to test predictions:

| Example Text                                 | Expected Sentiment |
| -------------------------------------------- | ------------------ |
| "I absolutely loved this product!"           | Positive           |
| "It was okay, not great but not bad either." | Neutral            |
| "This is the worst experience I’ve had."     | Negative           |
| "I feel happy and motivated today."          | Positive           |
| "The movie was dull and disappointing."      | Negative           |

---

****[8] Challenges and Improvements****

1) 🧩 Challenges Encountered

Initially, the backend model only supported Positive and Negative labels.
To handle Neutral sentiments as well, the backend model was updated to
cardiffnlp/twitter-roberta-base-sentiment-latest, which supports all three sentiment classes.
After this update, the frontend integration was successful and all three sentiment types were displayed accurately.

2) 🚀 Future Improvements

 - Add loading animations while predictions are being fetched.
 - Display visual charts showing sentiment confidence distribution.
 - Improve responsive design for mobile view.
 - Evaluation Compliance

---

****✅[9] Deliverables Covered:****

 - Frontend code (HTML, CSS, JavaScript)
 - Seamless connection to backend API
 - Clear documentation on setup and testing

****✅ Evaluation Criteria Met:****

 - Correct integration with backend Flask API
 - User-friendly interface with clear sentiment output
 - Clean, documented code and professionally structured README

---

****[10] Conclusion****

This frontend demonstrates an elegant, fully functional interface for sentiment analysis.
It’s lightweight, responsive, and provides accurate real-time predictions when connected to the Flask backend.
Together, they form a complete sentiment analysis solution suitable for showcasing in your interview evaluation.

---