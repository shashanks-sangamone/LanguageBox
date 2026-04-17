# LanguageBox Deployment Guide

## Prerequisites

- Node.js 18+
- MongoDB 6+ (local or Atlas)
- React Native CLI

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/languagebox
JWT_SECRET=your_secret_key_here
```

## Development Setup

### 1. Database
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas
# Create cluster and get connection string
```

### 2. Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:5000
```

### 3. Frontend
```bash
# Install dependencies
npm install

# Start Metro bundler
npm start

# Run on Android
npm run android
```

## Production Deployment

### Backend (Rail/Heroku/DigitalOcean)
1. Push code to GitHub
2. Connect to deployment platform
3. Set environment variables
4. Deploy

### Frontend (Play Store)
```bash
# Build debug APK
cd android
./gradlew assembleDebug

# Build release APK
./gradlew assembleRelease
```

### MongoDB Atlas
1. Create account at atlas.mongodb.com
2. Create cluster
3. Set IP whitelist
4. Get connection string
5. Use in backend .env

## Device Communication

The LanguageBox device communicates with the backend via:
1. **Heartbeat**: Device sends heartbeat to `/api/devices/heartbeat`
2. **Polling**: Device polls `/api/display/status/:deviceId`
3. **WebSocket**: Ready for real-time communication

## Security Considerations

1. Change JWT_SECRET in production
2. Use HTTPS in production
3. Implement rate limiting
4. Add input validation
5. Implement proper error handling

## Scaling for Rural Schools

- Offline-first capability (store lists locally)
- Sync when connection available
- Minimal bandwidth usage
- Low-end device compatibility
