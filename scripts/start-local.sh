#!/bin/bash

echo "🚀 Starting IntelliRead Platform Locally..."

# Start infrastructure with Docker Compose
echo "🏗️ Starting infrastructure (PostgreSQL, Redis, Kafka)..."
docker-compose up -d postgres redis kafka zookeeper

# Wait for infrastructure
echo "⏳ Waiting for infrastructure to be ready..."
sleep 30

# Start Discovery Server
echo "🔍 Starting Discovery Server..."
cd discovery-server
./mvnw spring-boot:run &
DISCOVERY_PID=$!
cd ..

# Wait for Discovery Server
echo "⏳ Waiting for Discovery Server..."
sleep 45

# Start all microservices
echo "🔧 Starting microservices..."

# Book Catalog Service
cd book-catalog-service
./mvnw spring-boot:run &
CATALOG_PID=$!
cd ..

# User Profile Service
cd user-profile-service
./mvnw spring-boot:run &
USER_PID=$!
cd ..

# Recommendation Service
cd recommendation-service
./mvnw spring-boot:run &
RECOMMENDATION_PID=$!
cd ..

# Analytics Service
cd analytics-service
./mvnw spring-boot:run &
ANALYTICS_PID=$!
cd ..

# Wait for services
echo "⏳ Waiting for services to start..."
sleep 60

# Start API Gateway
echo "🌐 Starting API Gateway..."
cd api-gateway
./mvnw spring-boot:run &
GATEWAY_PID=$!
cd ..

# Wait for API Gateway
echo "⏳ Waiting for API Gateway..."
sleep 30

# Start Admin Dashboard
echo "⚛️ Starting Admin Dashboard..."
cd admin-dashboard
PORT=3001 npm start &
DASHBOARD_PID=$!
cd ..

echo "✅ All services started successfully!"
echo ""
echo "🎯 Access your services:"
echo "📊 Admin Dashboard: http://localhost:3001"
echo "🌐 API Gateway: http://localhost:8080"
echo "🔍 Eureka Dashboard: http://localhost:8761"
echo "📚 Book Catalog: http://localhost:8081"
echo "👤 User Profile: http://localhost:8082"
echo "🤖 Recommendations: http://localhost:8083"
echo "📈 Analytics: http://localhost:8084"
echo ""
echo "🛑 To stop all services, run: ./scripts/stop-local.sh"

# Save PIDs for cleanup
echo "$DISCOVERY_PID $CATALOG_PID $USER_PID $RECOMMENDATION_PID $ANALYTICS_PID $GATEWAY_PID $DASHBOARD_PID" > .pids