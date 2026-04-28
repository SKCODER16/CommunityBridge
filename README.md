# CommunityBridge

A Data-Driven Volunteer Coordination Platform for Social Impact, powered by React (Vite), Node/Express, and the Google Gemini API.

## 1. Setup Instructions
1. Ensure you have Node.js 18+ installed.
2. Clone or download this project.
3. Install backend dependencies: `cd server && npm install`
4. Install frontend dependencies: `cd client && npm install`

## 2. Get your Gemini API Key
To utilize the AI prioritization and skill matching:
1. Visit [aistudio.google.com](https://aistudio.google.com)
2. Obtain a free API Key.
3. Open `server/.env` and set `GEMINI_API_KEY=your_key_here`.
*Note: If no API key is provided, the backend safely falls back to generated mock AI responses.*

## 3. Firebase Setup Steps (Optional for Local, Required for Production)
This app natively uses a local memory mock if Firebase isn't configured, so you can test it immediately.
To connect real Firebase Firestore:
1. Create a project in [Firebase Console](https://console.firebase.google.com).
2. Create a Firestore Database in Production mode.
3. Go to Project Settings -> Service Accounts -> Generate new private key.
4. Add the following to `server/.env`:
   ```
   FIREBASE_PROJECT_ID=your_id
   FIREBASE_CLIENT_EMAIL=your_service_email
   FIREBASE_PRIVATE_KEY="your_private_key_with_\n_newlines"
   ```

## 4. How to run locally
In terminal 1 (Backend):
```bash
cd server
npm start
```
*Port runs on 5000.*

In terminal 2 (Frontend):
```bash
cd client
npm run dev
```
*Vite starts a local server on port 5173.*

## 5. Deployment Guide
**Backend (Render)**
1. Create a Render account & connect GitHub.
2. Select "New Web Service" -> Provide your repo.
3. Set the Root Directory to `server`.
4. Build Command: `npm install`
5. Start Command: `node index.js`
6. Add your Environment Variables (Gemini Key, Firebase details).

**Frontend (Vercel)**
1. Connect Vercel to your GitHub repo.
2. Set Root Directory to `client`.
3. Framework Preset: Vite
4. Build Command: `npm run build`
5. Env Variables: Set `VITE_API_URL` to your Render backend URL (e.g. `https://your-service.onrender.com/api`).
