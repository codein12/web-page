# Fruit Mandi Sopore - Backend (FastAPI)

## Setup

1) Create venv and install deps

```bash
python -m venv .venv
. .venv/Scripts/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install fastapi==0.111.0 uvicorn[standard]==0.30.1 SQLAlchemy==2.0.31 pydantic==2.8.2 python-dotenv==1.0.1
```

2) Initialize database and seed

```bash
python seed.py
```

3) Run the API

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- Docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

## Endpoints

- Rates: `GET/POST /api/rates`, `GET/PUT/DELETE /api/rates/{id}`
- Vendors: `GET/POST /api/vendors`, `GET/PUT/DELETE /api/vendors/{id}`
- Customers: `GET/POST /api/customers`, `GET/PUT/DELETE /api/customers/{id}`

## Notes

- Default DB is SQLite file `fruit_mandi.db`. Override with env var `DATABASE_URL`.
- CORS is wide open for local development. Restrict in production.



