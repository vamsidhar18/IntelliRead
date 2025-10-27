#!/bin/bash

echo "🛑 Stopping IntelliRead Platform..."

# Kill Java processes
if [ -f .pids ]; then
    echo "🔧 Stopping microservices..."
    PIDS=$(cat .pids)
    for pid in $PIDS; do
        if kill -0 $pid 2>/dev/null; then
            kill $pid
            echo "Stopped process $pid"
        fi
    done
    rm .pids
fi

# Stop Docker containers
echo "🐳 Stopping Docker containers..."
docker-compose down

# Kill any remaining Java processes
echo "🧹 Cleaning up remaining processes..."
pkill -f "spring-boot:run"
pkill -f "java.*intelliread"

echo "✅ All services stopped successfully!"