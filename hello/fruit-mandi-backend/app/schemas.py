from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import date

class RateBase(BaseModel):
    product: str = Field(..., examples=["Apple (Kashmiri)"])
    price_per_kg: float = Field(..., gt=0)
    change_percent: float = 0.0

class RateCreate(RateBase):
    pass

class RateRead(RateBase):
    id: int
    class Config:
        from_attributes = True

class VendorBase(BaseModel):
    code: str
    name: str
    contact: Optional[str] = None
    rating: Optional[float] = None
    items: Optional[List[str]] = None
    status: Optional[str] = None

class VendorCreate(VendorBase):
    pass

class VendorRead(VendorBase):
    id: int
    class Config:
        from_attributes = True

class CustomerBase(BaseModel):
    code: str
    name: str
    segment: Optional[str] = None
    contact: Optional[str] = None
    last_order: Optional[date] = None
    status: Optional[str] = None
    email: Optional[str] = None

class CustomerCreate(CustomerBase):
    password: Optional[str] = None

class CustomerRead(CustomerBase):
    id: int
    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


