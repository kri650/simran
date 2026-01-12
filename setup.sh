#!/bin/bash

echo "🍯 Organic Honey E-Commerce Setup Script"
echo "=========================================="

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed or not in PATH"
    echo "Please install MongoDB or use MongoDB Atlas"
    echo "Update MONGODB_URI in backend/.env accordingly"
else
    echo "✅ MongoDB found"
fi

# Check Node.js version
echo "Checking Node.js version..."
node_version=$(node -v)
echo "✅ Node.js version: $node_version"

# Backend setup
echo ""
echo "Setting up Backend..."
cd backend

if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "✅ Created .env file (please update MongoDB URI if needed)"
else
    echo "✅ .env file already exists"
fi

if [ ! -d node_modules ]; then
    echo "Installing backend dependencies..."
    npm install
else
    echo "✅ Backend dependencies already installed"
fi

# Frontend setup
echo ""
echo "Setting up Frontend..."
cd ../frontend

if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "✅ Created .env file"
else
    echo "✅ .env file already exists"
fi

if [ ! -d node_modules ]; then
    echo "Installing frontend dependencies..."
    npm install
else
    echo "✅ Frontend dependencies already installed"
fi

cd ..

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo "1. Ensure MongoDB is running (or update MONGODB_URI in backend/.env)"
echo "2. Open TWO terminal windows"
echo ""
echo "Terminal 1 - Start Backend:"
echo "   cd backend && npm run dev"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "   cd frontend && npm run dev"
echo ""
echo "3. After backend starts, seed the database:"
echo "   curl -X POST http://localhost:5000/api/seed"
echo ""
echo "4. Open browser at http://localhost:3000"
echo ""
echo "🔑 Admin Login:"
echo "   Email: admin@organichoney.com"
echo "   Password: admin123"
echo ""
echo "Happy coding! 🍯"
