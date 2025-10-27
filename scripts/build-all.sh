#!/bin/bash

echo "🚀 Building IntelliRead Platform..."

# Build all services
echo "📦 Building Java services..."
./mvnw clean package -DskipTests

# Build Docker images
echo "🐳 Building Docker images..."

# Discovery Server
docker build -t intelliread/discovery-server:latest ./discovery-server/

# API Gateway
docker build -t intelliread/api-gateway:latest ./api-gateway/

# Book Catalog Service
docker build -t intelliread/book-catalog-service:latest ./book-catalog-service/

# User Profile Service
docker build -t intelliread/user-profile-service:latest ./user-profile-service/

# Recommendation Service
docker build -t intelliread/recommendation-service:latest ./recommendation-service/

# Analytics Service
docker build -t intelliread/analytics-service:latest ./analytics-service/

# Build React Admin Dashboard
echo "⚛️ Building React Admin Dashboard..."
cd admin-dashboard
npm install
npm run build
docker build -t intelliread/admin-dashboard:latest .
cd ..

echo "✅ All services built successfully!"
echo "🎯 Ready for deployment!"