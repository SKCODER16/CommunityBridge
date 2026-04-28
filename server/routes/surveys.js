const express = require('express');
const router = express.Router();
const multer = require('multer');
const { db } = require('../services/firebase');
const { analyzeSurvey } = require('../services/gemini');

const upload = multer({ storage: multer.memoryStorage() });

// POST /api/surveys -> Save survey + call Gemini
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { org, area, people_affected, description } = req.body;
    let base64Image = null;
    let mimeType = 'image/jpeg';
    
    if (req.file) {
      base64Image = req.file.buffer.toString('base64');
      mimeType = req.file.mimetype;
    }

    const textPayload = `Org: ${org}, Area: ${area}, People Affected: ${people_affected}, Description: ${description}`;
    
    // Analyze using Gemini
    const aiResult = await analyzeSurvey(textPayload, base64Image, mimeType);

    const newSurvey = {
      org,
      area,
      people_affected: parseInt(people_affected) || 0,
      description,
      status: 'pending',
      timestamp: Date.now(),
      ...aiResult // priority_score, category, urgency, summary, tags
    };

    let id = 'mock_id_' + Date.now();
    if (db) {
      const docRef = await db.collection('surveys').add(newSurvey);
      id = docRef.id;
    } else {
      // Mock local DB logic if no Firebase
      global.mockSurveys = global.mockSurveys || [];
      newSurvey.id = id;
      global.mockSurveys.push(newSurvey);
    }

    res.status(201).json({ id, ...newSurvey });
  } catch (error) {
    console.error("Error creating survey:", error);
    res.status(500).json({ error: "Failed to process survey" });
  }
});

// GET /api/surveys -> Fetch all
router.get('/', async (req, res) => {
  try {
    if (db) {
      try {
        const snapshot = await db.collection('surveys').orderBy('timestamp', 'desc').get();
        const surveys = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return res.json(surveys);
      } catch (e) {
        console.log("Firestore failed, using mock:", e.message);
        return res.json(global.mockSurveys || []);
      }
    } else {
      return res.json(global.mockSurveys || []);
    }
  } catch (error) {
    console.error("Error fetching surveys:", error);
    res.status(500).json({ error: "Failed to fetch surveys" });
  }
});

module.exports = router;
