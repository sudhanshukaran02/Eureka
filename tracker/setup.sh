#!/bin/bash

echo "🚀 Cosmic Watch - Quick Setup"
echo "================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cp backend/.env.example .env
    echo "⚠️  Please edit .env and add your NASA_API_KEY"
    echo ""
    echo "Get your NASA API key from: https://api.nasa.gov"
    echo ""
fi

echo "🐳 Building Docker images..."
docker-compose build

echo ""
echo "✨ Starting services..."
docker-compose up -d

echo ""
echo "🎉 Cosmic Watch is starting!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend API: http://localhost:5000/api"
echo "📊 MongoDB: localhost:27017"
echo ""
echo "💡 To view logs: docker-compose logs -f"
echo "🛑 To stop: docker-compose down"
echo ""
