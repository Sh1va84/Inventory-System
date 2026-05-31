from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from src.config.database import get_db
from src.controllers import order_controller
from src.schemas.order_schema import OrderCreate, OrderResponse

router = APIRouter(prefix="/api/orders", tags=["Orders"])


@router.get("", response_model=list[OrderResponse])
def list_orders(db: Session = Depends(get_db)):
    return order_controller.get_orders(db)


@router.get("/{order_id}", response_model=OrderResponse)
def retrieve_order(order_id: int, db: Session = Depends(get_db)):
    return order_controller.get_order(db, order_id)


@router.post("", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
def add_order(payload: OrderCreate, db: Session = Depends(get_db)):
    return order_controller.create_order(db, payload)
