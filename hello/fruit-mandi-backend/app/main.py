from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import rates, vendors, customers, auth as auth_router
from .database import Base, engine

app = FastAPI(title="Fruit Mandi Sopore API", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(rates.router, prefix="/api/rates", tags=["rates"])
app.include_router(vendors.router, prefix="/api/vendors", tags=["vendors"])
app.include_router(customers.router, prefix="/api/customers", tags=["customers"])
app.include_router(auth_router.router, prefix="/api/auth", tags=["auth"])

@app.get("/api/health")
def health_check():
    return {"status": "ok"}

@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)


