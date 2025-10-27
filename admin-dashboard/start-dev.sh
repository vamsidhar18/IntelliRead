#!/bin/bash

echo "🧠 Starting IntelliRead Admin Dashboard..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "🌐 Starting development server..."
echo "Dashboard will be available at: http://localhost:3001"
echo ""
echo "🎯 Demo credentials:"
echo "• admin / admin123"
echo "• demo / demo123"
echo "• librarian / lib123"

PORT=3001 npm start