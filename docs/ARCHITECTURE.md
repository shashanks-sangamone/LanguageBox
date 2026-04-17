# LanguageBox Architecture

## System Overview
```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Mobile App    │────▶│   Backend API   │────▶│    Database     │
│  (React Native) │     │   (Node.js)     │     │    (MongoDB)    │
└────────┬────────┘     └────────┬────────┘     └─────────────────┘
         │                        │
         │                        │
         ▼                        ▼
┌─────────────────┐     ┌─────────────────┐
│  LanguageBox    │◀────│   TTS Engine    │
│    Device       │     │   (Google/URL)  │
└─────────────────┘     └─────────────────┘
```

## Tech Stack
- **Frontend**: React Native 0.73
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Device Communication**: REST API (polling) + WebSocket ready
- **TTS**: Google Translate TTS API

## Component Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                        BACKEND                              │
├─────────────────────────────────────────────────────────────┤
│  Routes:                                                    │
│  ├── /api/auth (register, login, verify)                   │
│  ├── /api/devices (manage devices)                         │
│  ├── /api/lists (CRUD word lists)                          │
│  ├── /api/display (send words to device)                  │
│  ├── /api/history (class history)                         │
│  └── /api/subscription (plans, activation)                │
├─────────────────────────────────────────────────────────────┤
│  Models:                                                    │
│  ├── User (SuperAdmin, InstitutionAdmin, Teacher)         │
│  ├── Device (countryCode, institutionId, deviceId)       │
│  ├── WordList (teacherId, name, words[])                 │
│  ├── ClassHistory (date, listName, words, teacherId)     │
│  └── Subscription (plan, expiry, language)               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND                               │
├─────────────────────────────────────────────────────────────┤
│  Screens:                                                   │
│  ├── SplashScreen                                          │
│  ├── LoginScreen / RegisterScreen                          │
│  ├── LanguageSelectionScreen                              │
│  ├── DashboardScreen                                       │
│  ├── ListManagementScreen                                 │
│  ├── CreateEditListScreen                                 │
│  ├── DisplayControlScreen                                 │
│  └── SettingsScreen                                        │
├─────────────────────────────────────────────────────────────┤
│  Context:                                                   │
│  ├── AuthContext (user, token, login, logout)              │
│  ├── DeviceContext (current device, connection status)    │
│  └── AppContext (language, settings)                       │
└─────────────────────────────────────────────────────────────┘
```

## Device Communication Protocol
1. Mobile app sends word to device via API endpoint
2. Device polls or receives WebSocket message
3. Device displays word on LED
4. Device plays TTS audio (if enabled)

## API Endpoints Design
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/verify-email

GET    /api/devices
POST   /api/devices/register
GET    /api/devices/:id

GET    /api/lists
POST   /api/lists
PUT    /api/lists/:id
DELETE /api/lists/:id

POST   /api/display/send
GET    /api/display/status

GET    /api/history
POST   /api/history

GET    /api/subscription/plans
POST   /api/subscription/activate
GET    /api/subscription/status
```
