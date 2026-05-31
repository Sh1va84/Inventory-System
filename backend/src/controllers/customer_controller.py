from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from src.models.customer import Customer
from src.schemas.customer_schema import CustomerCreate, CustomerUpdate
from src.utils.exceptions import conflict, not_found


def get_customers(db: Session) -> list[Customer]:
    return db.query(Customer).order_by(Customer.id.desc()).all()


def get_customer(db: Session, customer_id: int) -> Customer:
    customer = db.query(Customer).filter(Customer.id == customer_id).first()
    if not customer:
        raise not_found("Customer")
    return customer


def create_customer(db: Session, payload: CustomerCreate) -> Customer:
    customer = Customer(**payload.model_dump())
    db.add(customer)
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise conflict("Customer email already exists") from exc
    db.refresh(customer)
    return customer


def update_customer(db: Session, customer_id: int, payload: CustomerUpdate) -> Customer:
    customer = get_customer(db, customer_id)
    for field, value in payload.model_dump().items():
        setattr(customer, field, value)
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise conflict("Customer email already exists") from exc
    db.refresh(customer)
    return customer


def delete_customer(db: Session, customer_id: int) -> None:
    customer = get_customer(db, customer_id)
    db.delete(customer)
    db.commit()
