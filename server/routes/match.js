const express = require('express');
const router = express.Router();
const { db } = require('../services/firebase');
const { matchVolunteers } = require('../services/gemini');

// POST /api/match -> Run Gemini matching for need
router.post('/', async (req, res) => {
  try {
    const { survey_id, volunteers_needed } = req.body;
    let surveyDoc = null;
    let availableVols = [];

    if (db) {
      if(survey_id) {
         const snap = await db.collection('surveys').doc(survey_id).get();
         if (snap.exists) surveyDoc = snap.data();
      }
      
      const volSnap = await db.collection('volunteers').where('status', '==', 'active').get();
      availableVols = volSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } else {
      surveyDoc = (global.mockSurveys || []).find(s => s.id === survey_id);
      availableVols = (global.mockVolunteers || []);
    }

    if (!surveyDoc) {
      return res.status(404).json({ error: "Need/Survey not found" });
    }

    const matched = await matchVolunteers(surveyDoc, availableVols, parseInt(volunteers_needed) || 3);
    
    // optionally save matches to db
    if (db) {
       for (const m of matched) {
         await db.collection('matches').add({
            survey_id,
            volunteer_name: m.name,
            score: m.score,
            reason: m.reason,
            matched_at: Date.now()
         });
       }
    } else {
       global.mockMatches = global.mockMatches || [];
       matched.forEach(m => global.mockMatches.push({ survey_id, ...m, matched_at: Date.now() }));
    }

    res.json({ results: matched });
  } catch (error) {
    console.error("Error running match:", error);
    res.status(500).json({ error: "Failed to run ai match" });
  }
});

module.exports = router;
