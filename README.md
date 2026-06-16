# Myself Vaishnavi - Full Stack Application

## Tech Stack
- **Frontend**: SvelteKit
- **Backend**: Express.js
- **Auth**: JWT + bcrypt (Email/Password) + Google OAuth
- **Sessions**: HTTP Only Cookies

## Project Structure
```
/workspace/project/
├── backend/
│   ├── server.js        # Express server with auth routes
│   ├── package.json
│   └── .env            # Environment variables
└── frontend/
    ├── src/
    │   ├── routes/
    │   │   ├── +page.svelte        # Landing page ("Myself Vaishnavi")
    │   │   ├── login/+page.svelte   # Login page
    │   │   ├── register/+page.svelte # Register page
    │   │   └── dashboard/+page.svelte # Dashboard (protected)
    │   ├── app.css                  # Global styles
    │   └── app.html                 # HTML template
    ├── svelte.config.js
    └── vite.config.js
```

## Running the Application

### 1. Start Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:3001
```

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

## Features
- ✅ Landing page with "Myself Vaishnavi" branding
- ✅ Email/Password registration and login
- ✅ Google OAuth login
- ✅ JWT authentication with HTTP-only cookies
- ✅ Protected dashboard route
- ✅ Logout functionality
- ✅ Modern UI with gradient accents

## Environment Variables (Backend .env)
```
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NODE_ENV=development
```

## API Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user
- `GET /auth/google` - Google OAuth login
- `GET /auth/google/callback` - Google OAuth callback