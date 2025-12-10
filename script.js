// Set this to your backend URL after deployment (e.g., https://your-api.up.railway.app)
const BACKEND_URL = "REPLACE_WITH_BACKEND_URL";

document.getElementById('predictBtn').addEventListener('click', async () => {
    const f1 = parseFloat(document.getElementById('f1').value || 0);
    const f2 = parseFloat(document.getElementById('f2').value || 0);
    const f3 = parseFloat(document.getElementById('f3').value || 0);

    const payload = { features: [f1, f2, f3] };

    if (BACKEND_URL.includes('REPLACE_WITH_BACKEND_URL')){
        document.getElementById('result').innerText = 'Please set BACKEND_URL in script.js to your API URL.';
        return;
    }

    try {
        const res = await fetch(BACKEND_URL + '/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.prediction !== undefined) {
            document.getElementById('result').innerText = 'Prediction: ' + data.prediction;
        } else if (data.error) {
            document.getElementById('result').innerText = 'API error: ' + data.error;
        } else {
            document.getElementById('result').innerText = JSON.stringify(data);
        }
    } catch (e) {
        document.getElementById('result').innerText = 'Request failed: ' + e.message;
    }
});

// Local CSV preview (no backend)
document.getElementById('fileInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
        const text = evt.target.result;
        // very small preview: show number of rows and columns
        const rows = text.trim().split('\n');
        const cols = rows[0].split(',');
        document.getElementById('chart1').innerText = `Preview: ${rows.length} rows × ${cols.length} columns`;
    };
    reader.readAsText(file);
});
