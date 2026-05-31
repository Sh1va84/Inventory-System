from fastapi import FastAPI

from src.config.database import Base, engine
from src.middleware.cors import configure_cors
from src.models import Customer, Order, OrderItem, Product
from src.routes.customer_routes import router as customer_router
from src.routes.order_routes import router as order_router
from src.routes.product_routes import router as product_router

app = FastAPI(title="Inventory and Order Management System")

configure_cors(app)
Base.metadata.create_all(bind=engine)

app.include_router(product_router)
app.include_router(customer_router)
app.include_router(order_router)


@app.get("/api/health")
def health_check():
    return {"status": "ok"}
