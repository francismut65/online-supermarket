# Supermarket Backend - Django REST API

## Overview
Django REST Framework backend for the supermarket online system with product management and order handling.

## Features
- **Product Management**: Browse products by category, search, and stock tracking
- **Order Management**: Create, track, and manage orders with multiple items
- **Admin Dashboard**: Full Django admin interface for data management
- **REST API**: Complete REST API for frontend integration

## API Endpoints

### Products
- `GET /api/products/` - List all products (paginated)
- `POST /api/products/` - Create a new product
- `GET /api/products/{id}/` - Get product details
- `PUT /api/products/{id}/` - Update product
- `DELETE /api/products/{id}/` - Delete product
- `GET /api/products/by_category/?category=Dairy` - Filter by category
- `GET /api/products/search/?q=apple` - Search products

### Orders
- `GET /api/orders/` - List all orders (paginated)
- `POST /api/orders/` - Create a new order
- `GET /api/orders/{id}/` - Get order details
- `GET /api/orders/by_status/?status=Pending` - Filter by status
- `PATCH /api/orders/{id}/update_status/` - Update order status

## Setup Instructions

### 1. Create Virtual Environment
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Run Migrations
```bash
python manage.py migrate
```

### 4. Create Superuser
```bash
python manage.py createsuperuser
```

### 5. Start Development Server
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`
Admin dashboard: `http://localhost:8000/admin/`

## Database Schema

### Product
- id: Integer (PK)
- name: String(200)
- category: Choice field (Produce, Dairy, Bakery, Canned Goods, Beverages)
- price: Decimal
- description: Text
- stock: Integer
- created_at: DateTime

### Order
- id: Integer (PK)
- customer_name: String(200)
- customer_email: Email
- delivery_address: Text
- delivery_date: Date
- total_price: Decimal
- status: Choice field (Pending, Confirmed, Shipped, Delivered, Cancelled)
- created_at: DateTime
- updated_at: DateTime

### OrderItem
- id: Integer (PK)
- order: ForeignKey to Order
- product: ForeignKey to Product
- quantity: Integer
- price: Decimal

## CORS Configuration
The backend is configured to accept requests from:
- `http://localhost:3000` (React frontend default)
- `http://localhost:8000` (Same-origin requests)

## Environment Variables (Optional)
Create a `.env` file in the backend folder:
```
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
SECRET_KEY=your-secret-key-here
```

## Production Deployment
Before deploying to production:
1. Set `DEBUG = False` in settings.py
2. Update `ALLOWED_HOSTS` with your domain
3. Update `CORS_ALLOWED_ORIGINS` with your frontend domain
4. Use a production database (PostgreSQL recommended)
5. Use a production WSGI server (Gunicorn or uWSGI)
