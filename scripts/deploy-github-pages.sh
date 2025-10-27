#!/bin/bash

echo "🚀 Deploying IntelliRead Dashboard to GitHub Pages..."

# Navigate to admin dashboard
cd admin-dashboard

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the React app
echo "🔨 Building React application..."
npm run build

# Deploy to GitHub Pages
echo "📤 Deploying to GitHub Pages..."
npm run deploy

echo "✅ Deployment completed!"
echo ""
echo "🎯 Your dashboard will be available at:"
echo "https://vamsidhar18.github.io/IntelliRead"
echo ""
echo "⏳ Note: It may take a few minutes for GitHub Pages to update."