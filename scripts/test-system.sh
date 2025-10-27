#!/bin/bash

echo "🧪 Testing IntelliRead Platform..."

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Test API Gateway
echo "🌐 Testing API Gateway..."
curl -f http://localhost:8080/actuator/health || echo "❌ API Gateway not ready"

# Test Discovery Server
echo "🔍 Testing Discovery Server..."
curl -f http://localhost:8761/actuator/health || echo "❌ Discovery Server not ready"

# Test Book Catalog Service
echo "📚 Testing Book Catalog Service..."
curl -f http://localhost:8081/actuator/health || echo "❌ Book Catalog Service not ready"

# Test User Profile Service
echo "👤 Testing User Profile Service..."
curl -f http://localhost:8082/actuator/health || echo "❌ User Profile Service not ready"

# Test Recommendation Service
echo "🤖 Testing Recommendation Service..."
curl -f http://localhost:8083/actuator/health || echo "❌ Recommendation Service not ready"

# Test Analytics Service
echo "📈 Testing Analytics Service..."
curl -f http://localhost:8084/actuator/health || echo "❌ Analytics Service not ready"

# Test Admin Dashboard
echo "⚛️ Testing Admin Dashboard..."
curl -f http://localhost:3001 || echo "❌ Admin Dashboard not ready"

echo ""
echo "✅ System test completed!"
echo ""
echo "🎯 Access your services:"
echo "📊 Admin Dashboard: http://localhost:3001"
echo "🌐 API Gateway: http://localhost:8080"
echo "🔍 Eureka Dashboard: http://localhost:8761"
echo ""
echo "📋 Service Health Checks:"
echo "curl http://localhost:8080/actuator/health"
echo "curl http://localhost:8081/actuator/health"
echo "curl http://localhost:8082/actuator/health"
echo "curl http://localhost:8083/actuator/health"
echo "curl http://localhost:8084/actuator/health"