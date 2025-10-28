# Task 3: Sentiment Analysis Integration

## Objective:
Integrate a sentiment analysis model into a simple web application. The application should allow users to input text (e.g., a product review) and receive sentiment analysis results (positive/negative/neutral).

## Instructions:

1. **Set Up the Sentiment Analysis API Backend**:
   - The **Flask API** for sentiment analysis is already set up in the **`sentiment-analysis-backend`** repository. Follow the instructions below to set it up and run it locally.
   - **Clone the sentiment analysis backend repository**:
     - Repository URL: [https://github.com/daythree-digital-ai/sentiment-analysis-backend](https://github.com/daythree-digital-ai/sentiment-analysis-backend)
   
2. **Backend Setup Instructions**:
   - **Clone the `sentiment-analysis-backend` repository**:
     ```bash
     git clone https://github.com/daythree-digital-ai/sentiment-analysis-backend.git
     ```
   - Navigate into the project directory:
     ```bash
     cd sentiment-analysis-backend
     ```

   - **Set up a virtual environment** (optional, but recommended to avoid conflicts):
     ```bash
     python -m venv venv
     ```

   - **Activate the virtual environment**:
     - On Windows:
       ```bash
       venv\Scripts\activate
       ```
     - On macOS/Linux:
       ```bash
       source venv/bin/activate
       ```

   - **Install dependencies** using `pip`:
     ```bash
     pip install -r requirements.txt
     ```

   - **Run the Flask app**:
     ```bash
     python app.py
     ```

   - The backend will be running locally at `http://127.0.0.1:5000/analyze`.

3. **Testing the API**:
   - You can test the API using **Postman**, **curl**, or any other tool for making HTTP requests.
   - Example **curl request**:
     ```bash
     curl -X POST http://127.0.0.1:5000/analyze \
       -H "Content-Type: application/json" \
       -d '{"text": "I absolutely love this product! It's amazing."}'
     ```

   - **Expected Response**:
     ```json
     [
       {
         "label": "POSITIVE",
         "score": 0.9998760228157043
       }
     ]
     ```

   - The API returns the **sentiment label** (`POSITIVE`, `NEGATIVE`, `NEUTRAL`) along with the **confidence score**.

4. **Frontend Integration**:
   - You will need to **build a simple frontend** (HTML, CSS, and JavaScript) that sends a **POST request** to the `/analyze` endpoint of the Flask backend with a text input (e.g., a product review).
   - **Frontend functionality** should include:
     - An **input field** where users can type a review.
     - A **submit button** that sends the review to the backend.
     - Display the **sentiment analysis result** (positive, negative, or neutral) below the input field.

   - You will integrate this frontend with the backend by sending a request to the backend's `/analyze` endpoint and displaying the result (positive, negative, or neutral) on the page.

5. **Submission**:
   - Provide the **backend code** (Flask app in the `sentiment-analysis-backend` repository).
   - Provide the **frontend code** (HTML, CSS, JavaScript) for interacting with the backend.
   - Include a **brief guide** explaining how to set up and run the backend locally, along with any dependencies (Flask, transformers, etc.).

---

## **Deliverables**:
- **Frontend code** (HTML, CSS, JavaScript).
- A **brief guide** explaining how to set up and run the backend locally, including any dependencies (Flask, transformers, etc.).

---

## **Evaluation Criteria**:
- Correct integration of the **sentiment analysis model** in the backend.
- The **user experience** of the frontend (ease of use, interface design).
- **Code quality** and **documentation** (clarity of the code and explanations).
