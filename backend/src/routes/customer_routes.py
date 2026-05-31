from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from src.config.database import get_db
from src.controllers import customer_controller
from src.schemas.customer_schema import (
    CustomerCreate,
    CustomerResponse,
    CustomerUpdate,
)

router = APIRouter(prefix="/api/customers", tags=["Customers"])


@router.get("", response_model=list[CustomerResponse])
def list_customers(db: Session = Depends(get_db)):
    return customer_controller.get_customers(db)


@router.get("/{customer_id}", response_model=CustomerResponse)
def retrieve_customer(customer_id: int, db: Session = Depends(get_db)):
    return customer_controller.get_customer(db, customer_id)


@router.post("", response_model=CustomerResponse, status_code=status.HTTP_201_CREATED)
def add_customer(payload: CustomerCreate, db: Session = Depends(get_db)):
    return customer_controller.create_customer(db, payload)


@router.put("/{customer_id}", response_model=CustomerResponse)
def edit_customer(
    customer_id: int, payload: CustomerUpdate, db: Session = Depends(get_db)
):
    return customer_controller.update_customer(db, customer_id, payload)


@router.delete("/{customer_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_customer(customer_id: int, db: Session = Depends(get_db)):
    customer_controller.delete_customer(db, customer_id)
