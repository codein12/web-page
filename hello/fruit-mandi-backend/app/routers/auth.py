from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas
from ..auth import create_access_token, get_password_hash, verify_password, get_current_subject

router = APIRouter()

@router.post("/register", response_model=schemas.CustomerRead)
def register_customer(payload: schemas.CustomerCreate, db: Session = Depends(get_db)):
    if payload.email:
        existing = db.query(models.Customer).filter(models.Customer.email == payload.email).first()
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")
    customer = models.Customer(
        code=payload.code,
        name=payload.name,
        segment=payload.segment,
        contact=payload.contact,
        last_order=payload.last_order,
        status=payload.status,
        email=payload.email,
        password_hash=get_password_hash(payload.password) if payload.password else None,
    )
    db.add(customer)
    db.commit()
    db.refresh(customer)
    return customer

@router.post("/login", response_model=schemas.TokenResponse)
def login(payload: schemas.LoginRequest, db: Session = Depends(get_db)):
    customer = db.query(models.Customer).filter(models.Customer.email == payload.email).first()
    if not customer or not customer.password_hash or not verify_password(payload.password, customer.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(subject=f"customer:{customer.id}")
    return {"access_token": token, "token_type": "bearer"}

@router.get("/me", response_model=schemas.CustomerRead)
def me(subject: str = Depends(get_current_subject), db: Session = Depends(get_db)):
    if not subject or not subject.startswith("customer:"):
        raise HTTPException(status_code=401, detail="Invalid token")
    customer_id = int(subject.split(":")[1])
    customer = db.get(models.Customer, customer_id)
    if not customer:
        raise HTTPException(status_code=404, detail="Not found")
    return customer



