# Quick Start Guide

## Starting the Application

### Option 1: Using the setup script (Linux/Mac)
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Important: Seed the Database

After the backend starts, seed the database with sample products and admin user:

```bash
curl -X POST http://localhost:5000/api/seed
```

Or use any API client (Postman, Insomnia, etc.) to send a POST request to:
`http://localhost:5000/api/seed`

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Admin Credentials

- **Email**: admin@organichoney.com
- **Password**: admin123

## Test the Application

1. Register a new user account
2. Browse products
3. Add items to cart (requires login)
4. Checkout and place order
5. View your orders
6. Login as admin to manage products and orders

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally, OR
- Update `MONGODB_URI` in `backend/.env` with your MongoDB Atlas connection string

### Port Already in Use
- Backend default port: 5000
- Frontend default port: 3000
- Change ports in respective `.env` files if needed

### Dependencies Issues
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Features to Test

✅ User Registration & Login
✅ Product Browsing & Filtering
✅ Add to Cart (requires login)
✅ Cart Management (update qty, remove items)
✅ Checkout Process
✅ Order Placement
✅ View Orders
✅ Admin Dashboard (product & order management)
