from sqlalchemy import Column, Integer, String, Float, Date, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Rate(Base):
    __tablename__ = "rates"
    id = Column(Integer, primary_key=True, index=True)
    product = Column(String, index=True, nullable=False)
    price_per_kg = Column(Float, nullable=False)
    change_percent = Column(Float, nullable=False, default=0.0)

class Vendor(Base):
    __tablename__ = "vendors"
    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, index=True, nullable=False)
    contact = Column(String, nullable=True)
    rating = Column(Float, nullable=True)
    items = Column(String, nullable=True)  # comma-separated list
    status = Column(String, nullable=True)

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, index=True, nullable=False)
    segment = Column(String, nullable=True)
    contact = Column(String, nullable=True)
    last_order = Column(Date, nullable=True)
    status = Column(String, nullable=True)
    # auth fields
    email = Column(String, unique=True, index=True, nullable=True)
    password_hash = Column(String, nullable=True)

class Challan(Base):
    __tablename__ = "challans"
    id = Column(Integer, primary_key=True, index=True)
    challan_number = Column(String, unique=True, index=True, nullable=False)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False)
    customer_name = Column(String, nullable=False)
    challan_date = Column(Date, nullable=False)
    consignment_no = Column(String, nullable=True)
    account_of = Column(String, nullable=True)
    full_cases = Column(Integer, default=0)
    half_cases = Column(Integer, default=0)
    
    # Sales totals
    total_quantity = Column(Float, default=0.0)
    total_gross_sale = Column(Float, default=0.0)
    total_expenses = Column(Float, default=0.0)
    net_sale = Column(Float, default=0.0)
    
    # Status and metadata
    status = Column(String, default="pending")  # pending, paid, overdue
    created_at = Column(DateTime, nullable=False)
    updated_at = Column(DateTime, nullable=False)
    notes = Column(Text, nullable=True)
    
    # Relationships
    customer = relationship("Customer", back_populates="challans")
    items = relationship("ChallanItem", back_populates="challan", cascade="all, delete-orphan")
    expenses = relationship("ChallanExpense", back_populates="challan", cascade="all, delete-orphan")

class ChallanItem(Base):
    __tablename__ = "challan_items"
    id = Column(Integer, primary_key=True, index=True)
    challan_id = Column(Integer, ForeignKey("challans.id"), nullable=False)
    peti = Column(String, nullable=True)
    dabba = Column(String, nullable=True)
    variety = Column(String, nullable=False)
    quantity = Column(Float, nullable=False)
    rate = Column(Float, nullable=False)
    gross_sale = Column(Float, nullable=False)
    
    # Relationships
    challan = relationship("Challan", back_populates="items")

class ChallanExpense(Base):
    __tablename__ = "challan_expenses"
    id = Column(Integer, primary_key=True, index=True)
    challan_id = Column(Integer, ForeignKey("challans.id"), nullable=False)
    expense_type = Column(String, nullable=False)  # Freight, Labour, Commission, etc.
    amount = Column(Float, nullable=False)
    paisa = Column(Integer, default=0)  # For paisa calculation
    
    # Relationships
    challan = relationship("Challan", back_populates="expenses")

# Update Customer model to include relationship
Customer.challans = relationship("Challan", back_populates="customer")
