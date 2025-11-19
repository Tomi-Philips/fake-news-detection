# 🚀 Deployment Guide

This guide covers different deployment options for the Fake News Detection System.

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- 4GB+ RAM
- 10GB+ disk space

## 🏠 Local Development

### Quick Setup
```bash
# Clone repository
git clone <repository-url>
cd fake_news_detection

# Train model (first time only)
python train_quick.py

# Run application
python run_app.py
```

### Manual Setup
```bash
# Backend
cd backend
pip install -r requirements.txt
python main.py

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## 🐳 Docker Deployment

### 1. Create Dockerfile for Backend

**backend/Dockerfile:**
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### 2. Create Dockerfile for Frontend

**frontend/Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
```

### 3. Docker Compose

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      - ./models:/app/models
    environment:
      - MODEL_PATH=/app/models/quick_model.pkl

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    environment:
      - REACT_APP_API_URL=http://localhost:8000

volumes:
  models:
```

### 4. Run with Docker
```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d

# Stop
docker-compose down
```

## ☁️ Cloud Deployment

### AWS Deployment

#### 1. EC2 Instance Setup
```bash
# Launch EC2 instance (t3.medium recommended)
# Install dependencies
sudo yum update -y
sudo yum install -y python3 python3-pip nodejs npm git

# Clone and setup
git clone <repository-url>
cd fake_news_detection
pip3 install -r backend/requirements.txt
cd frontend && npm install && npm run build
```

#### 2. Use PM2 for Process Management
```bash
# Install PM2
npm install -g pm2

# Create ecosystem file
```

**ecosystem.config.js:**
```javascript
module.exports = {
  apps: [
    {
      name: 'fake-news-backend',
      script: 'python3',
      args: 'main.py',
      cwd: './backend',
      env: {
        PORT: 8000
      }
    },
    {
      name: 'fake-news-frontend',
      script: 'serve',
      args: '-s dist -l 3000',
      cwd: './frontend'
    }
  ]
}
```

```bash
# Start services
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### 3. Configure Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Google Cloud Platform

#### 1. App Engine Deployment

**backend/app.yaml:**
```yaml
runtime: python39

env_variables:
  MODEL_PATH: models/quick_model.pkl

automatic_scaling:
  min_instances: 1
  max_instances: 10
```

**frontend/app.yaml:**
```yaml
runtime: nodejs18

env_variables:
  REACT_APP_API_URL: https://your-backend-url

automatic_scaling:
  min_instances: 1
  max_instances: 5
```

```bash
# Deploy backend
cd backend
gcloud app deploy

# Deploy frontend
cd frontend
npm run build
gcloud app deploy
```

### Heroku Deployment

#### 1. Backend (Heroku)

**Procfile:**
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

**runtime.txt:**
```
python-3.11.0
```

```bash
# Create Heroku app
heroku create fake-news-backend

# Deploy
git subtree push --prefix backend heroku main
```

#### 2. Frontend (Netlify/Vercel)

**netlify.toml:**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://your-backend-url.herokuapp.com/:splat"
  status = 200
```

## 🔧 Production Configuration

### Environment Variables

**Backend (.env):**
```env
MODEL_PATH=models/quick_model.pkl
LOG_LEVEL=INFO
CORS_ORIGINS=https://your-frontend-domain.com
MAX_CONTENT_LENGTH=1000000
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://your-backend-domain.com
VITE_APP_NAME=Fake News Detector
```

### Security Considerations

1. **HTTPS**: Always use HTTPS in production
2. **CORS**: Configure proper CORS origins
3. **Rate Limiting**: Implement rate limiting
4. **Input Validation**: Validate all inputs
5. **Monitoring**: Set up logging and monitoring

### Performance Optimization

1. **Model Caching**: Keep model in memory
2. **CDN**: Use CDN for frontend assets
3. **Compression**: Enable gzip compression
4. **Database**: Consider caching frequent requests

## 📊 Monitoring & Logging

### Backend Monitoring
```python
# Add to main.py
import logging
from fastapi import Request
import time

@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    logger.info(f"{request.method} {request.url} - {response.status_code} - {process_time:.2f}s")
    return response
```

### Health Checks
```python
@app.get("/health/detailed")
async def detailed_health():
    return {
        "status": "healthy",
        "model_loaded": model_pipeline is not None,
        "memory_usage": psutil.virtual_memory().percent,
        "disk_usage": psutil.disk_usage('/').percent,
        "uptime": time.time() - start_time
    }
```

## 🔄 CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml:**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Test Backend
        run: |
          cd backend
          pip install -r requirements.txt
          python -m pytest tests/
      
      - name: Test Frontend
        run: |
          cd frontend
          npm install
          npm run test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to production
        run: |
          # Your deployment commands here
```

## 🆘 Troubleshooting

### Common Issues

1. **Model not loading**: Check file paths and permissions
2. **CORS errors**: Configure proper origins
3. **Memory issues**: Increase instance size
4. **Slow responses**: Optimize model loading

### Logs Location
- **Local**: Console output
- **Docker**: `docker logs container_name`
- **PM2**: `pm2 logs`
- **Cloud**: Platform-specific logging

## 📈 Scaling

### Horizontal Scaling
- Use load balancers
- Deploy multiple instances
- Consider microservices architecture

### Vertical Scaling
- Increase CPU/RAM
- Use faster storage
- Optimize model size

---

**Need help?** Check the troubleshooting section or create an issue in the repository.
