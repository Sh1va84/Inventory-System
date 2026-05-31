# Inventory and Order Management System

A full-stack inventory application for managing products, customers, orders, and stock movement.

## Tech Stack

- Backend: Python, FastAPI, SQLAlchemy, PostgreSQL, Pydantic
- Frontend: React, Vite, Axios, React Router
- Containerization: Docker and Docker Compose

## Features

- Product CRUD with unique SKU validation
- Customer CRUD with unique email validation
- Order creation with multiple line items
- Stock validation before orders are created
- Automatic inventory reduction after successful orders
- Database transaction handling for order creation
- Clean dashboard UI for products, customers, and orders

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    schemas/
    utils/
    main.py
  requirements.txt
  Dockerfile
  .env.example

frontend/
  src/
    assets/
    components/
    pages/
    store/
    utils/
    App.jsx
    App.css
    main.jsx
  Dockerfile
  .env.example

docker-compose.yml
README.md
.env.example
```

## Local Setup With Docker

Create a `.env` file in the project root using `.env.example`, then run:

```bash
docker compose up --build
```

The services will be available at:

- Frontend: `http://localhost:8080`
- Backend API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`

## Backend Setup Without Docker

Create a PostgreSQL database, then create `backend/.env` using `backend/.env.example`.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn src.main:app --reload
```

## Frontend Setup Without Docker

Create `frontend/.env` using `frontend/.env.example`.

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Backend:

```text
DATABASE_URL=postgresql://inventory_user:inventory_password@localhost:5432/inventory_db
FRONTEND_URL=http://localhost:5173
```

Frontend:

```text
VITE_API_URL=http://localhost:8000/api
```

## API Endpoints

Products:

- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products`
- `PUT /api/products/{id}`
- `DELETE /api/products/{id}`

Customers:

- `GET /api/customers`
- `GET /api/customers/{id}`
- `POST /api/customers`
- `PUT /api/customers/{id}`
- `DELETE /api/customers/{id}`

Orders:

- `GET /api/orders`
- `GET /api/orders/{id}`
- `POST /api/orders`

Example order request:

```json
{
  "customer_id": 1,
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 2,
      "quantity": 1
    }
  ]
}
```

## Deployment Notes

Backend on Render:

- Set the build command to `pip install -r requirements.txt`
- Set the start command to `uvicorn src.main:app --host 0.0.0.0 --port $PORT`
- Add `DATABASE_URL` and `FRONTEND_URL` as environment variables

Frontend on Vercel:

- Set the build command to `npm run build`
- Set the output directory to `dist`
- Add `VITE_API_URL` as an environment variable
