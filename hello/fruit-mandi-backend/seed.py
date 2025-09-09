from datetime import date
from app.database import Base, engine, SessionLocal
from app import models

def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(models.Rate).count() == 0:
            db.add_all([
                models.Rate(product="Apple (Kashmiri)", price_per_kg=120, change_percent=4.5),
                models.Rate(product="Pear", price_per_kg=90, change_percent=-2.1),
                models.Rate(product="Cherry", price_per_kg=280, change_percent=1.2),
            ])
        if db.query(models.Vendor).count() == 0:
            db.add_all([
                models.Vendor(code="V-101", name="Sopore Fresh Traders", contact="+91 98765 43110", rating=4.6, items="Apple,Pear,Apricot", status="active"),
                models.Vendor(code="V-214", name="Kashmir Valley Produce", contact="+91 98453 66220", rating=4.3, items="Cherry,Apple", status="active"),
            ])
        if db.query(models.Customer).count() == 0:
            db.add_all([
                models.Customer(code="C-5501", name="North Mart Srinagar", segment="Retail", contact="+91 90011 22003", last_order=date.today(), status="good"),
                models.Customer(code="C-5509", name="Baramulla Wholesale Co.", segment="Wholesale", contact="+91 90055 11823", last_order=date.today(), status="warn"),
            ])
        db.commit()
        print("Seed completed.")
    finally:
        db.close()

if __name__ == "__main__":
    seed()



