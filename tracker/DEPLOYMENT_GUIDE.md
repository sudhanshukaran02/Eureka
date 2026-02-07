# Deployment Guide

## Production Deployment for Cosmic Watch

This guide covers deploying Cosmic Watch to various cloud platforms.

---

## 🏗️ Pre-Deployment Checklist

- [ ] Get NASA API key from https://api.nasa.gov
- [ ] Set strong `JWT_SECRET`
- [ ] Set strong `MONGODB_PASSWORD`
- [ ] Configure MongoDB (use MongoDB Atlas for production)
- [ ] Set `NODE_ENV=production`
- [ ] Update `FRONTEND_URL` to your domain
- [ ] SSL certificate ready (Let's Encrypt recommended)
- [ ] Domain name configured
- [ ] Backup strategy planned
- [ ] Monitoring set up

---

## 🚀 Deployment Options

### Option 1: Docker Hub + Docker Swarm (Simplest)

```bash
# 1. Build images
docker build -f Dockerfile.backend -t yourdockerhub/cosmic-watch-backend:latest .
docker build -f Dockerfile.frontend -t yourdockerhub/cosmic-watch-frontend:latest .

# 2. Push to Docker Hub
docker push yourdockerhub/cosmic-watch-backend:latest
docker push yourdockerhub/cosmic-watch-frontend:latest

# 3. On production server, deploy with docker-compose
docker-compose up -d
```

### Option 2: AWS ECS (Elastic Container Service)

```bash
# 1. Create ECR repositories
aws ecr create-repository --repository-name cosmic-watch-backend
aws ecr create-repository --repository-name cosmic-watch-frontend

# 2. Tag and push images
docker tag yourdockerhub/cosmic-watch-backend:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/cosmic-watch-backend:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/cosmic-watch-backend:latest

# 3. Create ECS cluster
aws ecs create-cluster --cluster-name cosmic-watch

# 4. Create task definitions (use AWS Console or CLI)
# 5. Create services pointing to task definitions
```

### Option 3: Google Cloud Run

```bash
# 1. Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/PROJECT-ID/cosmic-watch-backend
gcloud builds submit --tag gcr.io/PROJECT-ID/cosmic-watch-frontend

# 2. Deploy backend
gcloud run deploy cosmic-watch-backend \
  --image gcr.io/PROJECT-ID/cosmic-watch-backend \
  --platform managed \
  --region us-central1 \
  --set-env-vars="NODE_ENV=production,JWT_SECRET=..." \
  --memory 512Mi

# 3. Deploy frontend
gcloud run deploy cosmic-watch-frontend \
  --image gcr.io/PROJECT-ID/cosmic-watch-frontend \
  --platform managed \
  --region us-central1 \
  --memory 512Mi
```

### Option 4: Azure Container Instances

```bash
# 1. Create resource group
az group create --name cosmic-watch --location eastus

# 2. Create container registry
az acr create --resource-group cosmic-watch --name cosmicwatch --sku Basic

# 3. Build and push images
az acr build --registry cosmicwatch --image cosmic-watch-backend:latest -f Dockerfile.backend .

# 4. Deploy containers
az container create --resource-group cosmic-watch --name cosmic-watch-backend \
  --image cosmicwatch.azurecr.io/cosmic-watch-backend:latest \
  --environment-variables NODE_ENV=production ...
```

### Option 5: DigitalOcean App Platform

```yaml
# app.yaml
name: cosmic-watch
services:
- name: backend
  github:
    repo: yourusername/cosmic-watch
    branch: main
  build_command: npm --prefix backend install
  run_command: npm --prefix backend start
  environment_slug: node-js
  envs:
  - key: NODE_ENV
    value: production
  - key: JWT_SECRET
    value: ${JWT_SECRET}
  - key: NASA_API_KEY
    value: ${NASA_API_KEY}

- name: frontend
  github:
    repo: yourusername/cosmic-watch
    branch: main
  build_command: npm --prefix frontend install && npm --prefix frontend build
  run_command: npx serve -s frontend/dist -l 3000
  environment_slug: node-js
```

### Option 6: Heroku (Traditional)

```bash
# 1. Create Procfile
cat > Procfile << EOF
web: npm --prefix backend start
web: npm --prefix frontend start
EOF

# 2. Deploy
heroku create cosmic-watch
git push heroku main

# 3. Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret
heroku config:set NASA_API_KEY=your-key
```

---

## 🗄️ Database Setup

### Using MongoDB Atlas (Recommended)

```bash
# 1. Create cluster on MongoDB Atlas (mongodb.com)
# 2. Get connection string
# 3. Set in environment variable:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cosmic-watch?retryWrites=true&w=majority
```

### Self-Hosted MongoDB (AWS, DigitalOcean)

```bash
# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start service
sudo systemctl start mongod

# Create admin user
mongo << EOF
use cosmic-watch
db.createUser({
  user: 'admin',
  pwd: 'strong-password',
  roles: ['root']
})
EOF

# Update connection string
MONGODB_URI=mongodb://admin:strong-password@your-server:27017/cosmic-watch
```

---

## 🔐 Environment Variables (Production)

```bash
# Backend
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-very-strong-secret-key-minimum-32-characters
JWT_EXPIRE=7d
NASA_API_KEY=your-nasa-api-key
NASA_NEO_API_URL=https://api.nasa.gov/neo/rest/v1/feed
FRONTEND_URL=https://yourdomain.com
LOG_LEVEL=info

# Frontend
REACT_APP_API_URL=https://yourdomain.com/api
REACT_APP_SOCKET_URL=https://yourdomain.com
```

---

## 🌐 Nginx Reverse Proxy Setup

```nginx
upstream backend {
    server localhost:5000;
}

upstream frontend {
    server localhost:3000;
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Backend API
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Socket.io
    location /socket.io {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_buffering off;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 📊 SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
sudo systemctl enable certbot.timer
```

---

## 📈 Monitoring & Logging

### Using PM2 (Process Management)

```bash
# Install PM2
npm install -g pm2

# Create ecosystem.config.js
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [
    {
      name: 'cosmic-watch-backend',
      script: './backend/server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
EOF

# Start
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Monitoring with Datadog/New Relic

```bash
# Install New Relic agent
npm install newrelic --prefix backend

# Add to backend/server.js (first line)
require('newrelic');

# Set environment variable
NEW_RELIC_LICENSE_KEY=your-key
```

---

## 🔄 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build Docker images
        run: |
          docker build -f Dockerfile.backend -t cosmic-watch-backend:latest .
          docker build -f Dockerfile.frontend -t cosmic-watch-frontend:latest .
      
      - name: Push to Docker Hub
        run: |
          docker login -u ${{ secrets.DOCKER_USERNAME }} -p ${{ secrets.DOCKER_PASSWORD }}
          docker push cosmic-watch-backend:latest
          docker push cosmic-watch-frontend:latest
      
      - name: Deploy to production
        run: |
          ssh user@server 'cd cosmic-watch && docker-compose pull && docker-compose up -d'
```

---

## 🆘 Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Verify environment variables
docker-compose config
```

### Database connection error
```bash
# Test connection
mongo "$MONGODB_URI"

# Check credentials
echo $MONGODB_URI
```

### API not responding
```bash
# Check if port is open
sudo netstat -tlnp | grep 5000

# Check firewall
sudo ufw status
sudo ufw allow 5000
```

### SSL certificate issues
```bash
# Check certificate
sudo certbot certificates

# Renew
sudo certbot renew
```

---

## 📋 Post-Deployment

- [ ] Test all endpoints
- [ ] Verify WebSocket connection
- [ ] Check database backups
- [ ] Set up monitoring alerts
- [ ] Configure log rotation
- [ ] Test email notifications
- [ ] Create admin account
- [ ] Document deployment procedure
- [ ] Set up disaster recovery plan

---

## 🔄 Scaling Strategy

For high traffic:

1. **Horizontal Scaling**: Add more server instances
2. **Load Balancing**: Use HAProxy or cloud provider's load balancer
3. **Caching**: Add Redis for data caching
4. **CDN**: Use CloudFront, Cloudflare for static content
5. **Database Optimization**: Add indexes, optimize queries

---

## 📞 Support

For deployment issues:
- Check Docker logs
- Verify environment variables
- Test network connectivity
- Review error messages
- Check provider documentation

Happy deploying! 🚀
