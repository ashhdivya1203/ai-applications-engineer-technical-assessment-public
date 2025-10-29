const analyzeBtn = document.getElementById('analyzeBtn');
const inputText = document.getElementById('inputText');
const loading = document.getElementById('loading');
const resultDiv = document.getElementById('result');
const labelP = document.getElementById('label');
const scoreP = document.getElementById('score');
const errorDiv = document.getElementById('error');

// Backend URL (update if you change backend port)
const API_URL = 'http://127.0.0.1:5000/analyze';

function showError(msg){
  errorDiv.textContent = msg;
  errorDiv.classList.remove('hidden');
}

function clearError(){
  errorDiv.textContent = '';
  errorDiv.classList.add('hidden');
}

analyzeBtn.addEventListener('click', async () => {
  clearError();
  resultDiv.classList.add('hidden');

  const text = inputText.value.trim();
  if (!text) {
    showError('Please enter some text to analyze.');
    return;
  }

  analyzeBtn.disabled = true;
  loading.classList.remove('hidden');

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ text })
    });

    if (!res.ok) {
      // Try to extract an error message from JSON response, otherwise use status text
      const errJson = await res.json().catch(() => null);
      const errMsg = errJson?.error || res.statusText || `Status ${res.status}`;
      showError('Server error: ' + errMsg);
      return;
    }

    const data = await res.json();

    // Expecting an array with one object: [{ label, score }]
    if (!Array.isArray(data) || data.length === 0) {
      showError('Unexpected API response format.');
      return;
    }

    const item = data[0];
    if (!item || typeof item.label === 'undefined' || typeof item.score === 'undefined') {
      showError('Unexpected API response structure.');
      return;
    }

    const label = String(item.label).toUpperCase();

    // Normalize score safely:
    // - If backend returns 0.0-1.0 (raw probability), multiply by 100 for display.
    // - If backend returns already out-of-100 (e.g., 95.23), divide by 100 first.
    let rawScore = Number(item.score);
    if (Number.isNaN(rawScore)) rawScore = 0.0;

    // If backend mistakenly returns a percent (e.g., 95 or 95.23), normalize to 0-1 range
    if (rawScore > 1) {
      rawScore = rawScore / 100;
    }

    const displayPercent = (rawScore * 100).toFixed(2);

    // Update UI
    labelP.textContent = `Sentiment: ${label}`;
    scoreP.textContent = `Confidence: ${displayPercent}%`;

    // color coding
    labelP.style.color =
      label === 'POSITIVE' ? '#059669' :
      label === 'NEGATIVE' ? '#dc2626' : '#6b7280';

    resultDiv.classList.remove('hidden');

  } catch (e) {
    showError('Network or server error. Make sure backend is running and CORS is allowed.');
    console.error('Analyze error:', e);
  } finally {
    analyzeBtn.disabled = false;
    loading.classList.add('hidden');
  }
});
