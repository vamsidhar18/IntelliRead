# 🎯 IntelliRead Access Points

## 🚀 Quick Start
```bash
# Start the complete system
docker-compose up --build

# OR use the local development script
./scripts/start-local.sh
```

## 🌐 Service URLs

### Main Applications
- **📊 Admin Dashboard**: http://localhost:3001
- **🌐 API Gateway**: http://localhost:8080
- **🔍 Eureka Discovery**: http://localhost:8761

### Individual Microservices
- **📚 Book Catalog Service**: http://localhost:8081
- **👤 User Profile Service**: http://localhost:8082
- **🤖 Recommendation Service**: http://localhost:8083
- **📈 Analytics Service**: http://localhost:8084

### Infrastructure
- **🐘 PostgreSQL**: localhost:5432
- **🔴 Redis**: localhost:6379
- **📨 Kafka**: localhost:9092

## 🔐 Demo Credentials
- **Admin**: admin / admin123
- **Demo User**: demo / demo123
- **Librarian**: librarian / lib123

## 🧪 Health Checks
```bash
# Test all services
./scripts/test-system.sh

# Individual health checks
curl http://localhost:8080/actuator/health  # API Gateway
curl http://localhost:8081/actuator/health  # Book Catalog
curl http://localhost:8082/actuator/health  # User Profile
curl http://localhost:8083/actuator/health  # Recommendations
curl http://localhost:8084/actuator/health  # Analytics
```

## 🎮 API Testing
```bash
# Get books
curl http://localhost:8080/api/books

# Get user recommendations
curl http://localhost:8080/api/recommendations/user/1

# Get analytics dashboard
curl http://localhost:8080/api/analytics/dashboard

# Get users
curl http://localhost:8080/api/users
```