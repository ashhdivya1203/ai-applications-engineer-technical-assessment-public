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
      body: JSON.stringify({text})
    });

    if (!res.ok) {
      const err = await res.json().catch(()=>null);
      showError('Server error: ' + (err?.error || res.statusText));
      return;
    }

    const data = await res.json();
    // API returns an array with one object [{label, score}]
    // Handle object-based API response
if (!data.label || data.score === undefined) {
  showError('Unexpected API response.');
  return;
}

const {label, score} = data;
labelP.textContent = `Sentiment: ${label}`;
scoreP.textContent = `Confidence: ${score.toFixed(2)}%`;
labelP.style.color =
  label === 'POSITIVE' ? '#059669' :
  label === 'NEGATIVE' ? '#dc2626' : '#6b7280';

resultDiv.classList.remove('hidden');

    labelP.style.color = label === 'POSITIVE' ? '#059669' : label === 'NEGATIVE' ? '#dc2626' : '#6b7280';

    resultDiv.classList.remove('hidden');
  } catch (e) {
    showError('Network or server error. Make sure backend is running and CORS is allowed.');
    console.error(e);
  } finally {
    analyzeBtn.disabled = false;
    loading.classList.add('hidden');
  }
});
