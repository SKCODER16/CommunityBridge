const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

// Load mock data if no DB
require('./seed');

const app = express();
app.use(cors({ origin: '*' })); // Allow requests from Vercel frontend
app.use(express.json());
// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Import Routes
const surveyRoutes = require('./routes/surveys');
const volunteerRoutes = require('./routes/volunteers');
const matchRoutes = require('./routes/match');
const statsRoutes = require('./routes/stats');

app.use('/api/surveys', surveyRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/dashboard/stats', statsRoutes);

app.get('/', (req, res) => {
  res.send('CommunityBridge API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
