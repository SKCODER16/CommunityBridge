const express = require('express');
const router = express.Router();
const { db } = require('../services/firebase');

// GET /api/dashboard/stats -> Dashboard aggregated stats
router.get('/', async (req, res) => {
  try {
    let surveys = [];
    let vols = [];
    let matches = [];

    if (db) {
      try {
        const p1 = db.collection('surveys').get();
        const p2 = db.collection('volunteers').get();
        const p3 = db.collection('matches').get();
        const [sSnap, vSnap, mSnap] = await Promise.all([p1, p2, p3]);
        
        surveys = sSnap.docs.map(d=>d.data());
        vols = vSnap.docs.map(d=>d.data());
        matches = mSnap.docs.map(d=>d.data());
      } catch (firestoreError) {
        console.log("Firestore failed or is unconfigured. Falling back to Mock Data.", firestoreError.message);
        surveys = global.mockSurveys || [];
        vols = global.mockVolunteers || [];
        matches = global.mockMatches || [];
      }
    } else {
      surveys = global.mockSurveys || [];
      vols = global.mockVolunteers || [];
      matches = global.mockMatches || [];
    }

    const totalReports = surveys.length;
    const criticalNeeds = surveys.filter(s => s.urgency === 'critical').length;
    const activeVols = vols.filter(v => v.status === 'active').length;
    const matchRate = totalReports === 0 ? 0 : Math.round((matches.length / totalReports) * 100);

    const categoryCounts = surveys.reduce((acc, s) => {
       acc[s.category] = (acc[s.category] || 0) + 1;
       return acc;
    }, {});

    const recentAlerts = surveys
      .sort((a,b) => b.timestamp - a.timestamp)
      .slice(0, 5)
      .map(s => `New report: ${s.area} needs ${s.category}`);

    res.json({
      statCards: {
        totalReports,
        criticalNeeds,
        activeVolunteers: activeVols,
        matchRate
      },
      categoryData: Object.entries(categoryCounts).map(([name, count]) => ({ name, count })),
      recentAlerts
    });

  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Failed to load stats" });
  }
});

module.exports = router;
