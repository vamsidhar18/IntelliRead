#!/bin/bash

echo "🚀 Deploying IntelliRead to Kubernetes..."

# Create namespace
echo "📦 Creating namespace..."
kubectl apply -f k8s/namespace.yaml

# Deploy infrastructure (PostgreSQL, Redis, Kafka)
echo "🏗️ Deploying infrastructure..."
kubectl apply -f k8s/infrastructure.yaml

# Wait for infrastructure to be ready
echo "⏳ Waiting for infrastructure to be ready..."
kubectl wait --for=condition=ready pod -l app=postgres -n intelliread --timeout=300s
kubectl wait --for=condition=ready pod -l app=redis -n intelliread --timeout=300s
kubectl wait --for=condition=ready pod -l app=kafka -n intelliread --timeout=300s

# Deploy Discovery Server first
echo "🔍 Deploying Discovery Server..."
kubectl apply -f k8s/discovery-server-deployment.yaml
kubectl wait --for=condition=ready pod -l app=discovery-server -n intelliread --timeout=300s

# Deploy microservices
echo "🔧 Deploying microservices..."
kubectl apply -f k8s/book-catalog-deployment.yaml
kubectl apply -f k8s/user-profile-deployment.yaml
kubectl apply -f k8s/recommendation-deployment.yaml
kubectl apply -f k8s/analytics-deployment.yaml

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
kubectl wait --for=condition=ready pod -l app=book-catalog-service -n intelliread --timeout=300s
kubectl wait --for=condition=ready pod -l app=user-profile-service -n intelliread --timeout=300s
kubectl wait --for=condition=ready pod -l app=recommendation-service -n intelliread --timeout=300s
kubectl wait --for=condition=ready pod -l app=analytics-service -n intelliread --timeout=300s

# Deploy API Gateway
echo "🌐 Deploying API Gateway..."
kubectl apply -f k8s/api-gateway-deployment.yaml
kubectl wait --for=condition=ready pod -l app=api-gateway -n intelliread --timeout=300s

# Deploy Admin Dashboard
echo "⚛️ Deploying Admin Dashboard..."
kubectl apply -f k8s/admin-dashboard-deployment.yaml
kubectl wait --for=condition=ready pod -l app=admin-dashboard -n intelliread --timeout=300s

echo "✅ Deployment completed successfully!"
echo ""
echo "🎯 Access your services:"
echo "📊 Admin Dashboard: http://localhost:3001"
echo "🌐 API Gateway: http://localhost:8080"
echo "🔍 Eureka Dashboard: http://localhost:8761"
echo ""
echo "📋 Check status:"
echo "kubectl get pods -n intelliread"
echo "kubectl get services -n intelliread"