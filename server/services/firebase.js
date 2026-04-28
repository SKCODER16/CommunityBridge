const admin = require('firebase-admin');

// Since we are mocking the db with real functionality, and might not have a service account yet locally,
// we will just initialize an empty app or use standard mock unless provided.
// In a real Vercel/Render env, you'd parse FIREBASE_PRIVATE_KEY from environment variables.
// For this tutorial/demo to work without crashing before they add keys,
// we'll initialize conditionally.

let db = null;

if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
    });
    db = admin.firestore();
    console.log('Firebase initialized from ENV.');
  } catch(e) {
    console.error('Firebase init error. Falling back to local mock data.', e.message);
    db = null; // Ensure fallback
  }
} else {
  console.log('Firebase credentials missing. Using local memory mock for all API routes.');
  db = null;
}

module.exports = { admin, db };
