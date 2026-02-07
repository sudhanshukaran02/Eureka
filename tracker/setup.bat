@echo off
echo 🚀 Cosmic Watch - Quick Setup
echo ================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed. Please install Docker first.
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed
echo.

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo 📝 Creating .env file...
    copy backend\.env.example .env
    echo ⚠️  Please edit .env and add your NASA_API_KEY
    echo.
    echo Get your NASA API key from: https://api.nasa.gov
    echo.
)

echo 🐳 Building Docker images...
docker-compose build

echo.
echo ✨ Starting services...
docker-compose up -d

echo.
echo 🎉 Cosmic Watch is starting!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔌 Backend API: http://localhost:5000/api
echo 📊 MongoDB: localhost:27017
echo.
echo 💡 To view logs: docker-compose logs -f
echo 🛑 To stop: docker-compose down
echo.
