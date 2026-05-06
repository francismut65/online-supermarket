# Supermarket Online System

A full-stack e-commerce platform for online supermarket shopping with interactive product browsing, cart management, and order delivery tracking.

## 🚀 Tech Stack

### Frontend
- **React 19** with React Router
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Django 6.0** REST Framework
- **Python 3.14**
- **SQLite** database (development)
- **CORS** enabled for frontend integration

## 📁 Project Structure

```
supermarket-online/
├── supermarket-frontend/     # React application
│   ├── public/              # Static assets
│   ├── src/                 # React components & styles
│   ├── package.json         # Node dependencies
│   └── tailwind.config.js   # Tailwind configuration
│
├── backend/                 # Django REST API
│   ├── store/              # Main app with models & views
│   ├── supermarket_backend/ # Project settings
│   ├── manage.py           # Django management
│   ├── requirements.txt    # Python dependencies
│   └── db.sqlite3          # Database (auto-created)
│
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- Git

### Backend Setup

```bash
cd backend
python -m venv venv
.\venv\Scripts\activate  # Windows
source venv/bin/activate # Mac/Linux

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend runs at: `http://localhost:8000`
Admin dashboard: `http://localhost:8000/admin/` (username: `admin`, password: `admin123`)

### Frontend Setup

```bash
cd supermarket-frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

## 📊 Features

### Product Management
- Browse products by category
- Search functionality
- Real-time stock tracking
- Multiple product categories (Produce, Dairy, Bakery, Canned Goods, Beverages)

### Shopping Cart
- Add/remove items
- View cart summary
- Apply coupon codes
- Calculate discounts

### Order Management
- Place orders with delivery details
- Schedule delivery dates
- Track order status
- View order history

### Admin Dashboard
- Manage products and inventory
- View and update orders
- Customer management
- Order status tracking

## 🔗 API Endpoints

### Products
- `GET /api/products/` - List all products
- `POST /api/products/` - Create product
- `GET /api/products/{id}/` - Get product details
- `PUT /api/products/{id}/` - Update product
- `DELETE /api/products/{id}/` - Delete product
- `GET /api/products/search/?q=query` - Search products
- `GET /api/products/by_category/?category=Dairy` - Filter by category

### Orders
- `GET /api/orders/` - List all orders
- `POST /api/orders/` - Create new order
- `GET /api/orders/{id}/` - Get order details
- `GET /api/orders/by_status/?status=Pending` - Filter by status
- `PATCH /api/orders/{id}/update_status/` - Update order status

## 🎨 UI Components

### Dashboard
- Interactive product catalog with add-to-cart buttons
- Quick cart panel
- Order summary with pricing
- Coupon application
- Delivery scheduling

### Forms
- Product search and category filters
- Delivery address input
- Date picker for delivery
- Coupon code entry

## 📝 Sample Data

The database is pre-populated with 6 products:
1. Fresh Apples - Produce
2. Organic Milk - Dairy
3. Whole Grain Bread - Bakery
4. Eggs (12 pack) - Dairy
5. Tomato Soup - Canned Goods
6. Coffee Beans - Beverages

## 🔐 Security Notes

- CORS is configured for `localhost:3000` and `localhost:8000`
- Admin credentials (development): `admin` / `admin123`
- SQLite database for development only
- For production, use PostgreSQL and update security settings

## 📦 Production Deployment

### Frontend
```bash
npm run build
# Deploy the build/ folder to your static hosting
```

### Backend
1. Update `DEBUG = False` in settings.py
2. Configure `ALLOWED_HOSTS` with your domain
3. Use PostgreSQL instead of SQLite
4. Deploy with Gunicorn or uWSGI

## 🐛 Troubleshooting

### Port already in use
- Backend: Change port with `python manage.py runserver 8001`
- Frontend: Set `PORT=3001` and run `npm start`

### CORS errors
- Ensure backend is running on `http://localhost:8000`
- Check CORS settings in `backend/supermarket_backend/settings.py`

### Database errors
- Run `python manage.py migrate` to apply migrations
- Delete `db.sqlite3` to reset database

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please fork the repository and submit pull requests.

## 📞 Support

For issues and questions, please open an issue on the GitHub repository.

---

**Happy Shopping! 🛒**
