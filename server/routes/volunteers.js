const express = require('express');
const router = express.Router();
const { db } = require('../services/firebase');

// POST /api/volunteers -> Save volunteer
router.post('/', async (req, res) => {
  try {
    const { name, area, skills, hours_per_week, languages, transport } = req.body;
    
    const newVol = {
      name,
      area,
      skills: Array.isArray(skills) ? skills : skills.split(',').map(s=>s.trim()),
      hours_per_week: parseInt(hours_per_week),
      languages: Array.isArray(languages) ? languages : languages.split(',').map(l=>l.trim()),
      transport,
      status: 'active',
      created_at: Date.now()
    };

    let id = 'mock_vol_' + Date.now();
    if (db) {
      const docRef = await db.collection('volunteers').add(newVol);
      id = docRef.id;
    } else {
      global.mockVolunteers = global.mockVolunteers || [];
      newVol.id = id;
      global.mockVolunteers.push(newVol);
    }
    res.status(201).json({ id, ...newVol });
  } catch (error) {
    console.error("Error creating volunteer:", error);
    res.status(500).json({ error: "Failed to save volunteer" });
  }
});

// GET /api/volunteers -> Fetch all
router.get('/', async (req, res) => {
  try {
    if (db) {
      try {
        const snapshot = await db.collection('volunteers').orderBy('created_at', 'desc').get();
        const vols = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return res.json(vols);
      } catch (e) {
        console.log("Firestore failed, using mock:", e.message);
        return res.json(global.mockVolunteers || []);
      }
    } else {
      return res.json(global.mockVolunteers || []);
    }
  } catch (error) {
    console.error("Error fetching vols:", error);
    res.status(500).json({ error: "Failed to fetch volunteers" });
  }
});

module.exports = router;
