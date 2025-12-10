Backend (FastAPI) for Sales ML Project
======================================
Instructions:
1. Place your trained model as 'model.pkl' inside this backend/ folder.
   You can create it in your notebook with:
       import joblib
       joblib.dump(best_model, 'model.pkl')

2. To run locally:
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   uvicorn app:app --host 0.0.0.0 --port 8000

3. Deploy: Use Railway/Render/Heroku. Set start command to:
   uvicorn app:app --host 0.0.0.0 --port $PORT

API:
- GET /            -> health check
- POST /predict    -> JSON body: { "features": [f1, f2, ...] }
