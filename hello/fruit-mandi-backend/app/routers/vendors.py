from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from .. import models, schemas

router = APIRouter()

@router.get("/", response_model=List[schemas.VendorRead])
def list_vendors(db: Session = Depends(get_db)):
    return db.query(models.Vendor).all()

@router.post("/", response_model=schemas.VendorRead)
def create_vendor(payload: schemas.VendorCreate, db: Session = Depends(get_db)):
    vendor = models.Vendor(
        code=payload.code,
        name=payload.name,
        contact=payload.contact,
        rating=payload.rating,
        items=",".join(payload.items) if payload.items else None,
        status=payload.status,
    )
    db.add(vendor)
    db.commit()
    db.refresh(vendor)
    return vendor

@router.get("/{vendor_id}", response_model=schemas.VendorRead)
def get_vendor(vendor_id: int, db: Session = Depends(get_db)):
    vendor = db.get(models.Vendor, vendor_id)
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    return vendor

@router.put("/{vendor_id}", response_model=schemas.VendorRead)
def update_vendor(vendor_id: int, payload: schemas.VendorCreate, db: Session = Depends(get_db)):
    vendor = db.get(models.Vendor, vendor_id)
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    vendor.code = payload.code
    vendor.name = payload.name
    vendor.contact = payload.contact
    vendor.rating = payload.rating
    vendor.items = ",".join(payload.items) if payload.items else None
    vendor.status = payload.status
    db.commit()
    db.refresh(vendor)
    return vendor

@router.delete("/{vendor_id}")
def delete_vendor(vendor_id: int, db: Session = Depends(get_db)):
    vendor = db.get(models.Vendor, vendor_id)
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    db.delete(vendor)
    db.commit()
    return {"status": "deleted"}



