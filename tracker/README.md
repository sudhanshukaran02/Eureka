# Cosmic Watch - Real-Time Asteroid Tracking Platform

A production-ready full-stack web application for monitoring Near-Earth Objects (NEOs) using NASA's NeoWs API. Track asteroids, analyze risks, and receive real-time alerts about close approaches.

## 🚀 Features

### User Authentication & Verification
- Secure registration and login with JWT
- Password hashing using bcryptjs
- Protected routes for authenticated users
- User profiles with preferences

### Real-Time Data Integration
- Live integration with NASA NeoWs API
- Automatic daily data synchronization
- 6-hour update intervals for fresh data
- Efficient caching to reduce API calls

### Risk Analysis Engine
- Dynamic risk scoring based on:
  - Asteroid diameter
  - Velocity
  - Miss distance from Earth
- Risk categorization: Low, Medium, High, Critical
- Modular and testable calculation logic

### User Watchlist & Alerts
- Save specific asteroids for tracking
- Custom alert thresholds and parameters
- Real-time notifications via Socket.io
- Multi-channel delivery (dashboard, email, SMS ready)

### Real-Time Features
- WebSocket connection for instant alerts
- Live asteroid updates
- Community awareness of hazardous objects
- Periodic alert scheduling with cron jobs

### Dark Space-Themed UI
- Modern, responsive design with Tailwind CSS
- Space-themed color palette
- Loading states and error handling
- Mobile-friendly interface

## 📋 Project Structure

```
tracker/
├── backend/
│   ├── models/               # Mongoose schemas
│   │   ├── User.js
│   │   ├── Asteroid.js
│   │   ├── Watchlist.js
│   │   └── Alert.js
│   ├── controllers/          # Request handlers
│   │   ├── authController.js
│   │   └── asteroidController.js
│   ├── routes/               # API endpoints
│   │   ├── authRoutes.js
│   │   ├── asteroidRoutes.js
│   │   ├── watchlistRoutes.js
│   │   └── alertRoutes.js
│   ├── services/             # Business logic
│   │   ├── nasaService.js    # NASA API integration
│   │   └── alertService.js   # Alert scheduling
│   ├── middleware/           # Express middleware
│   │   └── authMiddleware.js
│   ├── sockets/              # WebSocket handlers
│   │   └── socketHandlers.js
│   ├── config/               # Configuration
│   │   └── database.js
│   ├── server.js             # Express app entry
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── RiskBadge.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── AsteroidsPage.jsx
│   │   │   ├── WatchlistPage.jsx
│   │   │   ├── AlertsPage.jsx
│   │   │   └── AsteroidDetailsPage.jsx
│   │   ├── services/         # API and Socket services
│   │   │   ├── api.js
│   │   │   └── socketService.js
│   │   ├── store/            # Zustand state management
│   │   │   └── store.js
│   │   ├── styles/           # CSS
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── package.json
│
├── docker-compose.yml        # Multi-container orchestration
├── Dockerfile.backend        # Backend image
├── Dockerfile.frontend       # Frontend image
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js 18+** with Express.js
- **MongoDB 7.0** for data persistence
- **Mongoose** for schema management
- **JWT** for authentication
- **Socket.io** for real-time communication
- **Axios** for HTTP requests
- **Node-cron** for scheduled tasks

### Frontend
- **React 18** for UI components
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Zustand** for state management
- **Socket.io Client** for real-time updates
- **Recharts** for data visualization (ready to use)

### DevOps
- **Docker** and **Docker Compose** for containerization
- Multi-stage builds for optimized images
- Health checks for service monitoring
- Volume management for data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB 7.0+
- Docker & Docker Compose (for containerized deployment)
- NASA NeoWs API Key (free from https://api.nasa.gov)

### Local Development Setup

1. **Clone and navigate:**
```bash
cd tracker
```

2. **Backend setup:**
```bash
cd backend
cp .env.example .env
# Edit .env with your NASA API key
npm install
npm run dev  # Starts on port 5000
```

3. **Frontend setup (in new terminal):**
```bash
cd frontend
npm install
npm run dev  # Starts on port 3000
```

4. **Access application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - API Docs available via endpoints

### Docker Deployment

1. **Configure environment:**
```bash
# Create .env file with your NASA API key
export NASA_API_KEY="your_api_key_here"
export JWT_SECRET="your_secret_key_here"
```

2. **Build and run:**
```bash
docker-compose up --build
```

3. **Access services:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

4. **Check logs:**
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/preferences` - Update preferences

### Asteroids
- `GET /api/asteroids/search?q=query` - Search asteroids
- `GET /api/asteroids/upcoming` - Get upcoming approaches
- `GET /api/asteroids/hazardous` - Get hazardous asteroids
- `GET /api/asteroids/stats` - Get asteroid statistics
- `GET /api/asteroids/:id` - Get asteroid details

### Watchlist
- `GET /api/watchlist` - Get user's watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:id` - Remove from watchlist
- `PUT /api/watchlist/:id` - Update watchlist entry
- `GET /api/watchlist/stats` - Get watchlist statistics

### Alerts
- `GET /api/alerts` - Get user's alerts
- `GET /api/alerts/:id` - Get alert details
- `PUT /api/alerts/:id/read` - Mark alert as read
- `PUT /api/alerts/read-all` - Mark all as read
- `DELETE /api/alerts/:id` - Delete alert
- `GET /api/alerts/stats` - Get alert statistics

## 🔌 WebSocket Events

### Client → Server
- `user-join` - Join personal user room
- `subscribe-asteroid` - Subscribe to asteroid updates
- `unsubscribe-asteroid` - Unsubscribe from asteroid
- `get-live-alerts` - Request live alerts
- `alert-read` - Mark alert as read
- `health-check` - Periodic health check

### Server → Client
- `new-alert` - New alert notification
- `asteroid-update` - Asteroid data update
- `global-alert` - Global hazard alert
- `subscribed` - Subscription confirmation
- `health-check-response` - Health check response

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs (10 salt rounds)
- Protected routes via middleware
- CORS enabled for frontend origin
- Helmet.js for HTTP security headers
- Input validation and sanitization
- Rate limiting ready (use express-rate-limit)
- HTTPS ready for production

## 📊 Data Models

### User
- Username, email, password (hashed)
- Profile information
- Preferences (alerts, notifications, theme)
- Subscription tier
- Statistics (watched count, alerts received)

### Asteroid
- NASA ID, name, designation
- Physical data (diameter, magnitude)
- Orbital parameters
- Close approaches with velocity and distance
- Risk score with category and reasoning
- Data source tracking

### Watchlist
- User reference
- Asteroid reference
- Custom tags and notes
- Alert settings and thresholds
- Priority level
- Tracking metrics

### Alert
- User reference
- Alert type (close_approach, risk_update, discovery)
- Severity level (info, warning, critical)
- Delivery status for multiple channels
- Expiration time (30 days default)
- Read status with timestamp

## 🎯 Risk Scoring Algorithm

Risk score (0-100) calculated from:

1. **Hazard Flag** (30 points) - Marked as potentially hazardous
2. **Diameter** (25 points) - Larger asteroids = higher risk
3. **Miss Distance** (30 points) - Closer approaches = higher risk
4. **Velocity** (15 points) - Faster velocity = higher risk

**Categories:**
- Low: 0-24 points
- Medium: 25-49 points
- High: 50-74 points
- Critical: 75+ points

## 🚀 Deployment

### Production Checklist
- [ ] Set strong `JWT_SECRET` in .env
- [ ] Configure NASA API key
- [ ] Set MongoDB credentials
- [ ] Enable HTTPS
- [ ] Configure email service for notifications
- [ ] Set up monitoring and logging
- [ ] Configure database backups
- [ ] Set resource limits in docker-compose

### Environment Variables

```bash
# Backend
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://user:pass@host:27017/cosmic-watch
JWT_SECRET=your_strong_secret_key
JWT_EXPIRE=7d
NASA_API_KEY=your_api_key
NASA_NEO_API_URL=https://api.nasa.gov/neo/rest/v1/feed
FRONTEND_URL=https://yourdomain.com
LOG_LEVEL=info

# Frontend
REACT_APP_API_URL=https://yourdomain.com/api
REACT_APP_SOCKET_URL=https://yourdomain.com
```

## 📈 Performance Optimizations

- Database indexes on frequently queried fields
- Asteroid data caching (6-hour intervals)
- Efficient pagination for large datasets
- Gzip compression enabled
- Static asset caching
- Image optimization ready
- Code splitting in frontend
- Lazy loading for routes

## 🐛 Error Handling

- Comprehensive try-catch blocks
- Meaningful error messages
- Error tracking hooks
- Graceful degradation
- User-friendly toast notifications
- Console logging for debugging

## 📝 Logging

- Morgan HTTP request logging (backend)
- Console-based event logging
- Error stack traces
- Socket connection/disconnection logs
- Database operation logs

## 🧪 Testing Ready

- Jest configured for backend
- Supertest for API testing
- Component testing structure ready
- Test database separation

## 🤝 Contributing

Contributions welcome! Please follow:
1. Create feature branch
2. Commit with clear messages
3. Push to your fork
4. Submit pull request

## 📜 License

MIT License - feel free to use in commercial projects

## 🙏 Acknowledgments

- NASA NeoWs API for asteroid data
- React and Node.js communities
- Tailwind CSS framework
- All open-source contributors

---

**Built during a hackathon with ❤️ for space enthusiasts and researchers**

For questions or support, please open an issue or contact the team.
