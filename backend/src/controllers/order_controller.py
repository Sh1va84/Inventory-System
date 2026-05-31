from decimal import Decimal

from sqlalchemy.orm import Session, joinedload

from src.models.customer import Customer
from src.models.order import Order
from src.models.order_item import OrderItem
from src.models.product import Product
from src.schemas.order_schema import OrderCreate
from src.utils.exceptions import bad_request, not_found


def get_orders(db: Session) -> list[Order]:
    return (
        db.query(Order)
        .options(
            joinedload(Order.customer),
            joinedload(Order.items).joinedload(OrderItem.product),
        )
        .order_by(Order.id.desc())
        .all()
    )


def get_order(db: Session, order_id: int) -> Order:
    order = (
        db.query(Order)
        .options(
            joinedload(Order.customer),
            joinedload(Order.items).joinedload(OrderItem.product),
        )
        .filter(Order.id == order_id)
        .first()
    )
    if not order:
        raise not_found("Order")
    return order


def create_order(db: Session, payload: OrderCreate) -> Order:
    customer = db.query(Customer).filter(Customer.id == payload.customer_id).first()
    if not customer:
        raise not_found("Customer")

    requested_items = _combine_items(payload)
    product_ids = list(requested_items.keys())
    products = (
        db.query(Product)
        .filter(Product.id.in_(product_ids))
        .with_for_update()
        .all()
    )
    products_by_id = {product.id: product for product in products}

    missing_ids = [product_id for product_id in product_ids if product_id not in products_by_id]
    if missing_ids:
        raise not_found(f"Product {missing_ids[0]}")

    total_amount = Decimal("0.00")
    for product_id, quantity in requested_items.items():
        product = products_by_id[product_id]
        if product.stock < quantity:
            raise bad_request(
                f"Insufficient stock for {product.name}. Available: {product.stock}"
            )
        total_amount += Decimal(product.price) * quantity

    try:
        order = Order(customer_id=payload.customer_id, total_amount=total_amount)
        db.add(order)
        db.flush()

        for product_id, quantity in requested_items.items():
            product = products_by_id[product_id]
            product.stock -= quantity
            db.add(
                OrderItem(
                    order_id=order.id,
                    product_id=product_id,
                    quantity=quantity,
                    price=product.price,
                )
            )

        db.commit()
    except Exception:
        db.rollback()
        raise

    return get_order(db, order.id)


def _combine_items(payload: OrderCreate) -> dict[int, int]:
    items: dict[int, int] = {}
    for item in payload.items:
        items[item.product_id] = items.get(item.product_id, 0) + item.quantity
    return items
