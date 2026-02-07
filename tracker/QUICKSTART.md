# Cosmic Watch - Quick Start Guide

## 🚀 Getting Started with Docker

The easiest way to run Cosmic Watch is with Docker and Docker Compose. This ensures all services (frontend, backend, and database) run consistently.

### Prerequisites
- Docker (https://www.docker.com/products/docker-desktop)
- Docker Compose (included with Docker Desktop)
- NASA NeoWs API Key (free from https://api.nasa.gov)

### Quick Setup (3 Steps)

#### Step 1: Get Your NASA API Key
1. Visit https://api.nasa.gov
2. Fill out the form to get a free API key
3. Check your email for the API key

#### Step 2: Configure Environment
```bash
# Copy the example env file
cp backend/.env.example .env

# Edit .env and add your NASA_API_KEY
# NASA_API_KEY=your_actual_key_here
```

#### Step 3: Run with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# On Windows, you can use the batch file
setup.bat

# On Mac/Linux, you can use the shell script
chmod +x setup.sh
./setup.sh
```

That's it! Your application is now running:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Database:** MongoDB on port 27017

---

## 🛠️ Local Development Setup

If you prefer to run services locally without Docker:

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your NASA API key and MongoDB URI
# Make sure MongoDB is running locally on port 27017

# Start the server
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup (in new terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
# Frontend runs on http://localhost:3000
```

---

## 📊 First Time Usage

### 1. Create Account
- Visit http://localhost:3000
- Click "Register"
- Create your account with username, email, and password

### 2. Login
- Enter your credentials
- You'll be taken to the dashboard

### 3. Explore Asteroids
- Go to "Asteroids" page
- Search for asteroids by name
- Click "Add to Watchlist" to track specific asteroids

### 4. Check Alerts
- Visit "Alerts" to see close approach notifications
- Subscribe to asteroids for real-time updates
- Set custom alert thresholds

### 5. View Dashboard
- See overview of tracked asteroids
- View upcoming close approaches
- Monitor risk assessments

---

## 🐳 Docker Commands Reference

```bash
# Start services in background
docker-compose up -d

# View logs from all services
docker-compose logs -f

# View logs from specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb

# Stop all services
docker-compose down

# Stop and remove all volumes (clean everything)
docker-compose down -v

# Rebuild images
docker-compose build

# Execute command in running container
docker-compose exec backend npm run dev
```

---

## 🔧 Troubleshooting

### Port Already in Use
If ports 3000, 5000, or 27017 are already in use:

```bash
# Edit docker-compose.yml and change ports:
# Change "3000:3000" to "3001:3000" for frontend
# Change "5000:5000" to "5001:5000" for backend
# Change "27017:27017" to "27018:27017" for MongoDB

# Then restart
docker-compose down
docker-compose up -d
```

### MongoDB Connection Error
```bash
# Check if MongoDB container is running
docker-compose ps

# View MongoDB logs
docker-compose logs mongodb

# Rebuild and restart MongoDB
docker-compose down -v
docker-compose up -d mongodb
```

### Backend Not Starting
```bash
# Check backend logs
docker-compose logs backend

# Verify MongoDB is running first
docker-compose up -d mongodb
sleep 10
docker-compose up -d backend
```

### NASA API Not Working
- Verify NASA_API_KEY is set in .env
- Check the key is correct from api.nasa.gov
- Backend logs will show "NASA API fetch error" if key is invalid

---

## 📡 API Endpoints (for Testing)

### Authentication
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123","confirmPassword":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Asteroids
```bash
# Search asteroids
curl http://localhost:5000/api/asteroids/search?q=Apophis

# Get upcoming approaches
curl http://localhost:5000/api/asteroids/upcoming

# Get hazardous asteroids
curl http://localhost:5000/api/asteroids/hazardous

# Get stats
curl http://localhost:5000/api/asteroids/stats
```

---

## 🚀 Production Deployment

### Using Docker in Production

1. **Set strong secrets:**
```bash
export JWT_SECRET="your-very-strong-random-secret-key"
export MONGODB_PASSWORD="your-strong-db-password"
export NASA_API_KEY="your-api-key"
```

2. **Edit docker-compose.yml:**
   - Use external MongoDB (e.g., MongoDB Atlas)
   - Set NODE_ENV to "production"
   - Configure proper FRONTEND_URL

3. **Deploy:**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Using Cloud Platforms

- **AWS ECS:** Use docker-compose template with ECS
- **Google Cloud Run:** Deploy containers separately
- **Azure Container Instances:** Deploy with Azure CLI
- **Heroku:** Use Dockerfile with Heroku buildpack
- **DigitalOcean App Platform:** Deploy from Git repo

---

## 📚 Learn More

- **Backend API Docs:** Check README.md in backend folder
- **Frontend Docs:** Check README.md in frontend folder
- **NASA API Docs:** https://api.nasa.gov
- **MongoDB Docs:** https://docs.mongodb.com

---

## 💡 Tips

1. **Speed up development:** Use `npm run dev` for hot-reload
2. **Database inspection:** Use MongoDB Compass to view data
3. **API testing:** Use Postman or Insomnia
4. **Real-time debugging:** Check browser console and network tab

---

## 🎯 Next Steps

After getting Cosmic Watch running:

1. Customize the risk calculation algorithm
2. Add more data visualization (3D orbits, charts)
3. Integrate email notifications
4. Add user authentication with OAuth
5. Deploy to cloud platform
6. Add mobile app with React Native
7. Implement data export features

---

Happy asteroid tracking! 🌌
