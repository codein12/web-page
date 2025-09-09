from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from .. import models, schemas

router = APIRouter()

@router.get("/", response_model=List[schemas.RateRead])
def list_rates(db: Session = Depends(get_db)):
    return db.query(models.Rate).all()

@router.post("/", response_model=schemas.RateRead)
def create_rate(payload: schemas.RateCreate, db: Session = Depends(get_db)):
    rate = models.Rate(
        product=payload.product,
        price_per_kg=payload.price_per_kg,
        change_percent=payload.change_percent,
    )
    db.add(rate)
    db.commit()
    db.refresh(rate)
    return rate

@router.get("/{rate_id}", response_model=schemas.RateRead)
def get_rate(rate_id: int, db: Session = Depends(get_db)):
    rate = db.get(models.Rate, rate_id)
    if not rate:
        raise HTTPException(status_code=404, detail="Rate not found")
    return rate

@router.put("/{rate_id}", response_model=schemas.RateRead)
def update_rate(rate_id: int, payload: schemas.RateCreate, db: Session = Depends(get_db)):
    rate = db.get(models.Rate, rate_id)
    if not rate:
        raise HTTPException(status_code=404, detail="Rate not found")
    rate.product = payload.product
    rate.price_per_kg = payload.price_per_kg
    rate.change_percent = payload.change_percent
    db.commit()
    db.refresh(rate)
    return rate

@router.delete("/{rate_id}")
def delete_rate(rate_id: int, db: Session = Depends(get_db)):
    rate = db.get(models.Rate, rate_id)
    if not rate:
        raise HTTPException(status_code=404, detail="Rate not found")
    db.delete(rate)
    db.commit()
    return {"status": "deleted"}



