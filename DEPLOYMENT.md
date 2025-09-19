# 🚀 Deployment Guide - Tutedude Proctoring System

## 📋 Prerequisites

### System Requirements
- **Node.js**: v16 or higher
- **MongoDB**: v4.4 or higher
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: 2GB free space
- **Browser**: Chrome 80+, Firefox 75+, Safari 13+

### Development Environment
- **Git**: For version control
- **Code Editor**: VS Code recommended
- **Terminal**: Command line access

## 🏗️ Local Development Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd tutedude-proctoring-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment
```bash
# Copy environment template
cp env.example .env

# Edit .env file with your settings
# PORT=3000
# MONGODB_URI=mongodb://localhost:27017/proctoring
# NODE_ENV=development
```

### 4. Start MongoDB
```bash
# Windows
net start MongoDB

# Linux/Mac
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:6.0
```

### 5. Start Application
```bash
# Development mode
npm run dev

# Production mode
npm start
```

### 6. Access Application
Open browser: `http://localhost:3000`

## 🐳 Docker Deployment

### 1. Using Docker Compose (Recommended)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 2. Manual Docker Build
```bash
# Build image
docker build -t proctoring-system .

# Run container
docker run -p 3000:3000 -e MONGODB_URI=mongodb://host.docker.internal:27017/proctoring proctoring-system
```

## ☁️ Cloud Deployment

### Heroku Deployment

#### 1. Prepare for Heroku
```bash
# Install Heroku CLI
# Create Procfile
echo "web: npm start" > Procfile

# Add MongoDB Atlas connection
# Update MONGODB_URI in environment variables
```

#### 2. Deploy to Heroku
```bash
# Login to Heroku
heroku login

# Create app
heroku create your-proctoring-app

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Deploy
git push heroku main
```

### AWS Deployment

#### 1. EC2 Instance Setup
```bash
# Launch EC2 instance (t3.medium recommended)
# Install Node.js and MongoDB
# Clone repository
# Configure security groups (port 3000)
```

#### 2. Production Configuration
```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name proctoring-system

# Save PM2 configuration
pm2 save
pm2 startup
```

### DigitalOcean Deployment

#### 1. Droplet Setup
```bash
# Create droplet (4GB RAM recommended)
# Install Node.js and MongoDB
# Configure firewall
# Setup SSL certificate
```

#### 2. Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔧 Production Configuration

### Environment Variables
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://username:password@host:port/database
JWT_SECRET=your-secure-jwt-secret
UPLOAD_PATH=/app/uploads
REPORT_PATH=/app/reports
```

### Security Considerations
1. **HTTPS**: Use SSL certificates for production
2. **CORS**: Configure appropriate CORS settings
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **Authentication**: Add user authentication if needed
5. **Data Privacy**: Ensure GDPR compliance

### Performance Optimization
1. **Caching**: Implement Redis for session caching
2. **CDN**: Use CDN for static assets
3. **Load Balancing**: Use multiple instances behind load balancer
4. **Database**: Optimize MongoDB indexes
5. **Monitoring**: Implement application monitoring

## 📊 Monitoring and Maintenance

### Health Checks
```bash
# Check application status
curl http://localhost:3000/health

# Check MongoDB connection
mongo --eval "db.runCommand('ping')"
```

### Log Management
```bash
# View application logs
pm2 logs proctoring-system

# View MongoDB logs
tail -f /var/log/mongodb/mongod.log
```

### Backup Strategy
```bash
# MongoDB backup
mongodump --db proctoring --out /backup/$(date +%Y%m%d)

# Application backup
tar -czf app-backup-$(date +%Y%m%d).tar.gz /app
```

## 🔍 Troubleshooting

### Common Issues

#### 1. Camera Not Working
```bash
# Check browser permissions
# Ensure HTTPS in production
# Test with different browsers
```

#### 2. MongoDB Connection Issues
```bash
# Check MongoDB status
systemctl status mongod

# Check connection string
# Verify network connectivity
```

#### 3. Performance Issues
```bash
# Monitor system resources
htop
# Check MongoDB performance
db.stats()
```

#### 4. Detection Not Working
```bash
# Check browser console for errors
# Verify MediaPipe and TensorFlow.js loading
# Test with different lighting conditions
```

### Debug Mode
```bash
# Enable debug logging
DEBUG=* npm start

# Check specific modules
DEBUG=proctoring:* npm start
```

## 📈 Scaling Considerations

### Horizontal Scaling
1. **Load Balancer**: Use nginx or HAProxy
2. **Session Storage**: Use Redis for session sharing
3. **Database**: Use MongoDB replica sets
4. **File Storage**: Use cloud storage (AWS S3, etc.)

### Vertical Scaling
1. **CPU**: Increase CPU cores for detection processing
2. **RAM**: Increase memory for model loading
3. **Storage**: Use SSD for better I/O performance

## 🔒 Security Best Practices

### 1. Network Security
- Use HTTPS everywhere
- Configure firewall rules
- Implement VPN for admin access
- Use secure WebSocket connections

### 2. Application Security
- Validate all inputs
- Sanitize user data
- Implement rate limiting
- Use secure session management

### 3. Data Protection
- Encrypt sensitive data
- Implement data retention policies
- Regular security audits
- GDPR compliance

## 📋 Deployment Checklist

### Pre-deployment
- [ ] Code review completed
- [ ] Tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] SSL certificates obtained

### Deployment
- [ ] Application deployed
- [ ] Database connected
- [ ] Health checks passing
- [ ] Monitoring configured
- [ ] Backup strategy implemented

### Post-deployment
- [ ] Smoke tests completed
- [ ] Performance monitoring active
- [ ] Documentation updated
- [ ] Team notified
- [ ] Rollback plan ready

## 🆘 Support and Maintenance

### Regular Maintenance
- **Weekly**: Check logs and performance
- **Monthly**: Update dependencies
- **Quarterly**: Security audit
- **Annually**: Full system review

### Emergency Procedures
1. **Incident Response**: Document and escalate
2. **Rollback Plan**: Quick revert to previous version
3. **Data Recovery**: Restore from backups
4. **Communication**: Notify stakeholders

## 📞 Support Contacts

- **Technical Issues**: Create GitHub issue
- **Security Concerns**: Email security team
- **Performance Issues**: Check monitoring dashboard
- **User Support**: Provide user documentation

---

## 🎯 Quick Start Commands

```bash
# Local development
npm install && npm run dev

# Docker deployment
docker-compose up -d

# Production deployment
npm install -g pm2 && pm2 start server.js
```

**Ready to deploy! 🚀**
