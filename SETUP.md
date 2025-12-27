# Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your MongoDB URI:
```
MONGODB_URI=mongodb://localhost:27017/productivity-dashboard
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/productivity-dashboard
```

4. Start the backend server:
```bash
npm run dev
```
Server will run on http://localhost:5000

## Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```
Frontend will run on http://localhost:3000

## Testing the Application

1. Open http://localhost:3000 in your browser
2. Click "Create Account" to register a new user
3. Fill in the signup form and submit
4. Login with your credentials
5. You'll be redirected to the dashboard

## Project Structure Explanation

### Backend Files:
- `server.js` - Main Express server setup
- `models/User.js` - MongoDB user schema
- `routes/auth.js` - Authentication routes (login/signup)
- `middleware/auth.js` - JWT token verification
- `.env` - Environment variables

### Frontend Files:
- `src/App.jsx` - Main app with routing
- `src/pages/Login.jsx` - Login page component
- `src/pages/Signup.jsx` - Signup page component
- `src/pages/Dashboard.jsx` - Protected dashboard page
- `src/components/ProtectedRoute.jsx` - Route protection
- `src/utils/api.js` - API utility functions
- `src/index.css` - Styling