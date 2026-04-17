# LanguageBox Database Schema (MongoDB)

## Collections

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique, required),
  password: String (hashed, required),
  name: String (required),
  role: String (enum: ['superadmin', 'institution_admin', 'teacher']),
  countryCode: String (3 letters, e.g., 'IND'),
  institutionId: String,
  deviceIds: [ObjectId] (references Device),
  emailVerified: Boolean (default: false),
  verificationToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Devices Collection
```javascript
{
  _id: ObjectId,
  deviceId: String (unique, e.g., 'IND45678'),
  countryCode: String (3 letters),
  institutionId: String,
  name: String,
  language: String (current language code),
  status: String (enum: ['active', 'inactive', 'offline']),
  currentWord: String,
  displayMode: String (enum: ['static', 'scroll']),
  ttsEnabled: Boolean,
  ttsSpeed: Number (1-10),
  ttsDelay: Number (seconds),
  lastHeartbeat: Date,
  ipAddress: String,
  firmwareVersion: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. WordLists Collection
```javascript
{
  _id: ObjectId,
  teacherId: ObjectId (ref: User),
  deviceId: ObjectId (ref: Device),
  name: String (required),
  description: String,
  language: String,
  words: [
    {
      word: String,
      translation: String,
      example: String
    }
  ],
  isPublic: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### 4. ClassHistory Collection
```javascript
{
  _id: ObjectId,
  teacherId: ObjectId (ref: User),
  deviceId: ObjectId (ref: Device),
  listId: ObjectId (ref: WordList),
  listName: String,
  words: [String],
  duration: Number (seconds),
  startedAt: Date,
  endedAt: Date,
  ttsEnabled: Boolean,
  createdAt: Date
}
```

### 5. Subscriptions Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  deviceId: ObjectId (ref: Device),
  plan: String (enum: ['1year', '3year']),
  language: String,
  startDate: Date,
  endDate: Date,
  isActive: Boolean,
  autoRenew: Boolean,
  paymentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 6. Languages Collection
```javascript
{
  _id: ObjectId,
  code: String (2 letters, e.g., 'en'),
  name: String (e.g., 'English'),
  nativeName: String (e.g., 'English'),
  isRtl: Boolean,
  ttsVoice: String,
  ttsLanguageCode: String
}
```

### Indexes
```javascript
// Users
{ email: 1 }
{ role: 1 }
{ institutionId: 1 }

// Devices
{ deviceId: 1 } (unique)
{ countryCode: 1, institutionId: 1 }

// WordLists
{ teacherId: 1 }
{ deviceId: 1 }

// ClassHistory
{ teacherId: 1, createdAt: -1 }
{ deviceId: 1, createdAt: -1 }

// Subscriptions
{ userId: 1 }
{ deviceId: 1 }
{ endDate: 1 }
```

## Relationships
- SuperAdmin manages all institutions
- InstitutionAdmin manages users within their institution
- Teachers create word lists and control device display
- Teachers can only access devices assigned to their institution
