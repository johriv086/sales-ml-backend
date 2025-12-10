from fastapi import FastAPI
from pydantic import BaseModel
import joblib, os, numpy as np

app = FastAPI()
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")

class PredictRequest(BaseModel):
    features: list

model = None
if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
        print("Loaded model from", MODEL_PATH)
    except Exception as e:
        print("Warning: failed to load model.pkl:", e)

@app.get("/")
def root():
    return {"status":"ok", "note":"Deploy this backend and add model.pkl in backend/ to enable predictions."}

@app.post("/predict")
def predict(req: PredictRequest):
    global model
    if model is None:
        return {"error":"Model not loaded. Upload model.pkl in backend folder."}
    arr = np.array(req.features).reshape(1, -1)
    pred = model.predict(arr)
    try:
        return {"prediction": float(pred[0])}
    except:
        return {"prediction": pred.tolist()}
