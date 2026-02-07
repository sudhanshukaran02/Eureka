# Cosmic Watch - Complete Platform Overview

## 🌌 Project Summary

**Cosmic Watch** is a production-ready full-stack asteroid tracking platform that monitors near-Earth objects in real-time. It provides researchers and space enthusiasts with live NASA data, risk analysis, customizable alerts, and a beautiful dark-themed dashboard.

---

## 📚 Documentation Map

### Getting Started
- **[QUICKSTART.md](QUICKSTART.md)** - 3-step setup guide (5 min read)
- **[README.md](README.md)** - Complete documentation (30 min read)
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Production deployment options

### Development Reference
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - What's built and how
- **[frontend/STYLING_GUIDE.md](frontend/STYLING_GUIDE.md)** - UI/UX guidelines

### Tools & Utilities
- **[cli.js](cli.js)** - Command-line utility for common tasks

---

## 🗂️ Project Structure

```
cosmic-watch/
├── backend/                          # Express.js API server
│   ├── config/                       # Configuration files
│   │   └── database.js               # MongoDB connection
│   ├── models/                       # Mongoose schemas
│   │   ├── User.js                   # User model (auth, preferences)
│   │   ├── Asteroid.js               # Asteroid model (data, risk score)
│   │   ├── Watchlist.js              # Watchlist model (tracked asteroids)
│   │   └── Alert.js                  # Alert model (notifications)
│   ├── controllers/                  # Business logic
│   │   ├── authController.js         # Authentication handlers
│   │   └── asteroidController.js     # Asteroid handlers
│   ├── routes/                       # API endpoints
│   │   ├── authRoutes.js             # /api/auth/* endpoints
│   │   ├── asteroidRoutes.js         # /api/asteroids/* endpoints
│   │   ├── watchlistRoutes.js        # /api/watchlist/* endpoints
│   │   └── alertRoutes.js            # /api/alerts/* endpoints
│   ├── services/                     # External integrations & logic
│   │   ├── nasaService.js            # NASA NeoWs API client
│   │   └── alertService.js           # Alert scheduling & delivery
│   ├── middleware/                   # Express middleware
│   │   └── authMiddleware.js         # JWT verification
│   ├── sockets/                      # WebSocket handlers
│   │   └── socketHandlers.js         # Socket.io event handlers
│   ├── scripts/                      # Utilities
│   │   └── seedDb.js                 # Database seeding
│   ├── server.js                     # Express app entry point
│   ├── .env.example                  # Environment template
│   └── package.json                  # Dependencies
│
├── frontend/                         # React.js UI
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   ├── RiskBadge.jsx         # Risk level display
│   │   │   ├── LoadingSpinner.jsx    # Loading indicator
│   │   │   └── ProtectedRoute.jsx    # Auth guard
│   │   ├── pages/                    # Page components
│   │   │   ├── LoginPage.jsx         # Login form
│   │   │   ├── RegisterPage.jsx      # Registration form
│   │   │   ├── DashboardPage.jsx     # Main dashboard
│   │   │   ├── AsteroidsPage.jsx     # Search & browse
│   │   │   ├── WatchlistPage.jsx     # User watchlist
│   │   │   ├── AlertsPage.jsx        # Alert management
│   │   │   ├── AsteroidDetailsPage.jsx # Detail view
│   │   │   └── NotFound.jsx          # 404 page
│   │   ├── services/                 # API integration
│   │   │   ├── api.js                # Axios HTTP client
│   │   │   └── socketService.js      # Socket.io client
│   │   ├── store/                    # State management
│   │   │   └── store.js              # Zustand stores
│   │   ├── utils/                    # Utility functions
│   │   │   ├── helpers.js            # Format, debounce functions
│   │   │   └── constants/
│   │   │       └── index.js          # App constants
│   │   ├── styles/                   # Styling
│   │   │   ├── index.css             # Global styles
│   │   │   ├── tailwind.config.js    # Tailwind config
│   │   │   └── postcss.config.js     # PostCSS config
│   │   ├── App.jsx                   # Router setup
│   │   ├── main.jsx                  # React entry
│   │   └── index.html                # HTML template
│   ├── STYLING_GUIDE.md              # UI guidelines
│   ├── vite.config.js                # Vite config
│   └── package.json                  # Dependencies
│
├── docker/                           # Docker configuration
│   ├── Dockerfile.backend            # Backend image
│   ├── Dockerfile.frontend           # Frontend image
│   └── docker-compose.yml            # Orchestration
│
├── scripts/                          # Setup scripts
│   ├── setup.sh                      # Unix/Mac setup
│   └── setup.bat                     # Windows setup
│
├── CLI & Documentation
│   ├── cli.js                        # Command-line utility
│   ├── README.md                     # Complete guide
│   ├── QUICKSTART.md                 # Quick start
│   ├── DEPLOYMENT_GUIDE.md           # Production deployment
│   ├── IMPLEMENTATION_SUMMARY.md     # Feature checklist
│   ├── INDEX.md                      # This file
│   ├── .env.example                  # Environment template
│   ├── .gitignore                    # Git exclusions
│   └── .dockerignore                 # Docker exclusions
```

---

## 🚀 Quick Start (3 Steps)

### 1️⃣ Get NASA API Key
```
Visit: https://api.nasa.gov
Sign up and get your free API key
```

### 2️⃣ Setup Environment
```bash
# Windows
setup.bat

# macOS/Linux
chmod +x setup.sh && ./setup.sh
```

### 3️⃣ Access Application
```
Frontend: http://localhost:3000
Backend API: http://localhost:5000/api
WebSocket: ws://localhost:5000
```

---

## 🛠️ CLI Commands

Use the command-line utility for common tasks:

```bash
# Show help
node cli.js help

# Setup environment
node cli.js setup-env

# Docker management
node cli.js start-docker --build
node cli.js stop-docker
node cli.js clean-docker
node cli.js logs --service backend --follow

# Development
node cli.js install-deps
node cli.js dev
node cli.js seed-db
```

---

## 📱 User Features

### 🔐 Authentication
- User registration with email validation
- Secure login with JWT tokens
- Password hashing with bcryptjs (10 rounds)
- Session management with token expiry

### 📊 Dashboard
- Real-time asteroid statistics
- Upcoming close approaches (30-day forecast)
- Most hazardous asteroids ranking
- Live alert feed with severity indicators
- Risk score trends

### 🔍 Search & Discovery
- Search asteroids by name, ID, or designation
- Filter by hazard status and risk level
- Detailed asteroid information
- Close approach history with orbital data

### ⭐ Watchlist
- Add/remove asteroids to watch
- Set custom alert thresholds
- Track asteroid metrics
- Priority management

### 🚨 Alerts & Notifications
- Real-time alerts for watched asteroids
- Customizable alert parameters
- Multi-channel delivery (dashboard, WebSocket, email-ready, SMS-ready)
- Alert history and management
- Severity-based categorization

### 📈 Analytics
- Risk analysis with 4-factor algorithm
- Hazard scoring (0-100 scale)
- Close approach distance tracking
- Velocity analysis
- Historical trends

---

## 🔧 Technical Stack

### Backend
| Component | Version | Purpose |
|-----------|---------|---------|
| Node.js | 18+ | Runtime environment |
| Express | 4.18.2 | Web framework |
| MongoDB | 7.5.0 | Database |
| Mongoose | Latest | ODM |
| Socket.io | 4.7.2 | Real-time communication |
| JWT | 9.1.0 | Authentication |
| Bcryptjs | 2.4.3 | Password hashing |
| Axios | 1.5.0 | HTTP client |
| node-cron | 3.0.2 | Job scheduling |
| Helmet | 7.0.0 | Security headers |
| Morgan | 1.10.0 | Logging |

### Frontend
| Component | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI framework |
| Vite | 4.4.0 | Build tool |
| React Router | 6.15.0 | Routing |
| Tailwind CSS | 3.3.0 | Styling |
| Zustand | 4.4.0 | State management |
| Socket.io Client | 4.7.2 | Real-time client |
| Axios | 1.5.0 | HTTP client |
| Lucide React | 0.292.0 | Icons |
| React Toastify | 9.1.3 | Notifications |

### DevOps
| Component | Purpose |
|-----------|---------|
| Docker | Containerization |
| Docker Compose | Orchestration |
| Nginx | Reverse proxy |
| Let's Encrypt | SSL certificates |

---

## 📡 API Endpoints

### Authentication (6 endpoints)
```
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login user
GET    /api/auth/me                # Get current user
PUT    /api/auth/profile           # Update profile
PUT    /api/auth/preferences       # Update preferences
POST   /api/auth/logout            # Logout
```

### Asteroids (5 endpoints)
```
GET    /api/asteroids/search       # Search asteroids
GET    /api/asteroids/:id          # Get asteroid details
GET    /api/asteroids/upcoming     # Upcoming approaches
GET    /api/asteroids/hazardous    # Hazardous asteroids
GET    /api/asteroids/stats        # Statistics
```

### Watchlist (5 endpoints)
```
GET    /api/watchlist              # Get user watchlist
POST   /api/watchlist              # Add asteroid
DELETE /api/watchlist/:asteroidId  # Remove asteroid
PUT    /api/watchlist/:asteroidId  # Update settings
GET    /api/watchlist/stats        # Watchlist stats
```

### Alerts (6 endpoints)
```
GET    /api/alerts                 # Get user alerts
GET    /api/alerts/stats           # Alert statistics
GET    /api/alerts/:id             # Get alert details
PUT    /api/alerts/:id/read        # Mark as read
PUT    /api/alerts/read-all        # Mark all as read
DELETE /api/alerts/:id             # Delete alert
```

---

## 🔄 WebSocket Events

### Client → Server
```javascript
'user-join'              // User joins personal room
'subscribe-asteroid'     // Subscribe to asteroid updates
'unsubscribe-asteroid'   // Unsubscribe from asteroid
'get-live-alerts'        // Request live alerts
'alert-read'             // Mark alert as read
'health-check'           // Ping for connection health
```

### Server → Client
```javascript
'new-alert'              // New alert for user
'asteroid-update'        // Asteroid data updated
'global-alert'           // System-wide alert
'connection-health'      // Health check response
```

---

## 🎯 Risk Scoring Algorithm

Risk Score (0-100) = (Hazard × 0.30) + (Diameter × 0.25) + (Miss Distance × 0.30) + (Velocity × 0.15)

**Factors:**
- **Hazard Flag** (30%): NASA classification of hazardous status
- **Diameter** (25%): Asteroid size relative to known hazards
- **Miss Distance** (30%): How close approach comes to Earth
- **Velocity** (15%): Speed relative to Earth's orbit

**Categories:**
- 0-25: Low Risk (Green)
- 26-50: Medium Risk (Yellow)
- 51-75: High Risk (Orange)
- 76-100: Critical Risk (Red)

---

## 🔐 Security Features

✅ JWT token-based authentication
✅ Password hashing with 10-round bcryptjs
✅ CORS protection with configurable origins
✅ Security headers (Helmet.js)
✅ Input validation and sanitization
✅ Rate limiting ready (Express RateLimit)
✅ HTTPS/SSL support
✅ Environment variable protection
✅ Database access control
✅ WebSocket room-based subscriptions
✅ Token expiry and refresh ready
✅ SQL injection prevention (Mongoose)

---

## 📈 Scalability Features

✅ Horizontal scaling ready (stateless backend)
✅ Load balancing compatible
✅ Database indexing optimized
✅ Caching-ready architecture
✅ CDN-ready static assets
✅ Pagination on list endpoints
✅ Connection pooling for database
✅ Compression middleware enabled
✅ Async/await error handling
✅ Queue-ready alert system
✅ Monitoring endpoints ready
✅ Log aggregation compatible

---

## 🐛 Troubleshooting

### Common Issues & Solutions

**Port Already in Use**
```bash
# Find process using port
lsof -i :5000
# Kill process
kill -9 <PID>
```

**Database Connection Error**
```bash
# Check MongoDB is running
sudo systemctl status mongod

# Verify connection string
echo $MONGODB_URI
```

**Frontend Not Connecting to API**
```bash
# Check CORS settings in backend/server.js
# Update FRONTEND_URL in .env
# Restart both services
```

**Docker Issues**
```bash
# View detailed logs
docker-compose logs -f

# Rebuild images
docker-compose build --no-cache

# Full reset
docker-compose down -v
docker system prune -a
```

---

## 📞 Getting Help

### Resources
- **API Issues**: See README.md API section
- **Deployment**: See DEPLOYMENT_GUIDE.md
- **UI/Styling**: See frontend/STYLING_GUIDE.md
- **Features**: See IMPLEMENTATION_SUMMARY.md
- **Setup**: See QUICKSTART.md

### Debug Mode
```bash
# Backend debug logging
LOG_LEVEL=debug npm start

# Frontend verbose
VITE_DEBUG=true npm run dev

# MongoDB shell
mongo "your-connection-string"
```

---

## 🎓 Learning Resources

### Understanding the Architecture
1. Start with QUICKSTART.md for setup
2. Read README.md for overview
3. Explore backend/server.js structure
4. Review services/ for business logic
5. Check frontend/App.jsx for routing

### Code Examples
- **Authentication**: See controllers/authController.js
- **API Integration**: See services/nasaService.js
- **Real-Time**: See sockets/socketHandlers.js
- **State Management**: See frontend/store/store.js
- **Components**: See frontend/src/pages/ for page examples

---

## 🚀 Next Steps

### Immediate (0-1 hour)
1. Get NASA API key
2. Run setup script
3. Explore dashboard
4. Add first asteroid to watchlist

### Short Term (1-7 days)
1. Customize alerts thresholds
2. Create multiple user accounts
3. Test all features thoroughly
4. Review and understand codebase

### Medium Term (1-4 weeks)
1. Deploy to production
2. Monitor performance
3. Gather user feedback
4. Plan enhancements

### Long Term (1+ months)
- Add 3D orbit visualization
- Implement email notifications
- Create mobile app
- Add community features
- Deploy to cloud platform

---

## 📋 Production Checklist

Before deploying to production:

- [ ] Set strong JWT_SECRET
- [ ] Use MongoDB Atlas or managed database
- [ ] Enable HTTPS/SSL
- [ ] Set up monitoring and logging
- [ ] Configure backups
- [ ] Set NODE_ENV=production
- [ ] Disable console logging in production
- [ ] Configure CORS properly
- [ ] Set up CDN for static assets
- [ ] Plan disaster recovery
- [ ] Document deployment process
- [ ] Set up CI/CD pipeline

---

## 📄 File Glossary

| File | Purpose | Key Content |
|------|---------|------------|
| server.js | Express entry point | App setup, middleware, routes |
| .env.example | Config template | Required environment variables |
| seedDb.js | Database initialization | Sample asteroid data |
| nasaService.js | NASA API client | Data fetching & normalization |
| alertService.js | Alert logic | Notification scheduling |
| socketHandlers.js | WebSocket events | Real-time communication |
| authMiddleware.js | Auth guards | JWT verification |
| App.jsx | React routing | Route configuration |
| store.js | State management | Zustand stores |
| api.js | HTTP client | Axios configuration |
| socketService.js | Socket client | Connection management |
| tailwind.config.js | Style config | Colors & animations |

---

## 🎉 You're All Set!

Welcome to **Cosmic Watch**! You now have:
- ✅ Complete production-ready backend
- ✅ Beautiful responsive frontend
- ✅ Real-time WebSocket communication
- ✅ NASA NeoWs API integration
- ✅ Comprehensive documentation
- ✅ Docker deployment setup
- ✅ CLI utility for common tasks

**Ready to track asteroids? Start with QUICKSTART.md!** 🌌

---

## 📝 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024 | Initial release - Complete platform |

---

## 📄 License

This project was created for educational and hackathon purposes.

---

**Last Updated**: 2024
**Status**: Production-Ready ✅
**Contributors**: Full-Stack Development Team 🚀

For questions or issues, refer to the appropriate documentation file listed above.

Happy asteroid tracking! 🌌🛰️
