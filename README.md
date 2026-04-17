# LanguageBox - Smart Language Learning Device

LanguageBox is a smart classroom device system with LED display, speaker for pronunciation (TTS), controlled via mobile app by teachers for language learning in schools.

## Project Structure

```
languagebox-app/
├── backend/                    # Node.js Express API
│   ├── src/
│   │   ├── config/            # Configuration
│   │   ├── middleware/        # Auth middleware
│   │   ├── models/            # Mongoose models
│   │   ├── routes/            # API routes
│   │   └── server.js          # Entry point
│   └── package.json
├── src/                       # React Native Frontend
│   ├── components/            # Reusable components
│   ├── constants/             # App constants
│   ├── context/               # React Context
│   ├── navigation/            # Navigation config
│   ├── screens/               # Screen components
│   ├── services/              # API services
│   └── utils/                 # Utilities
├── docs/                      # Documentation
├── App.js                     # App entry
└── package.json
```

## Tech Stack

- **Frontend**: React Native 0.73
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB
- React Native CLI

### Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm start
```

### Frontend Setup

```bash
npm install
npm start        # Start Metro
npm run android  # Run on Android
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Devices
- `GET /api/devices` - List devices
- `POST /api/devices/register` - Register device
- `PUT /api/devices/:id` - Update device

### Word Lists
- `GET /api/lists` - Get all lists
- `POST /api/lists` - Create list
- `PUT /api/lists/:id` - Update list
- `DELETE /api/lists/:id` - Delete list

### Display Control
- `POST /api/display/send` - Send word to device
- `POST /api/display/start` - Start class session
- `POST /api/display/stop` - Stop class session

### History
- `GET /api/history` - Get class history
- `GET /api/history/stats` - Get stats

## User Roles

- **SuperAdmin**: Factory-level control
- **InstitutionAdmin**: Manage institution users
- **Teacher**: Create/manage word lists, control device display

## Features

1. **Multi-language Support**: 20+ languages (10 international + 10 Indian)
2. **Device Configuration**: Country code + Institution ID + Device ID
3. **Word List Management**: Create, edit, delete word lists
4. **Class Display**: Show words on LED display
5. **Text-to-Speech**: Pronunciation via TTS
6. **Class History**: Track sessions

## License

MIT
