global.mockSurveys = [
  { id: '1', org: 'Sewa International', area: 'Dhankawadi', category: 'Food', people_affected: 150, description: 'Food shortage among temporary shelter residents', urgency: 'critical', priority_score: 95, summary: 'Critical food shortage for 150 people in Dhankawadi shelter.', tags: ['Food', 'Shelter', 'Urgent'], timestamp: Date.now() - 10000, status: 'pending' },
  { id: '2', org: 'Doctors W/O Borders', area: 'Kothrud', category: 'Healthcare', people_affected: 50, description: 'Need basic medical supplies and checkups', urgency: 'high', priority_score: 80, summary: 'Basic medical supplies and checkups needed for 50 people in Kothrud.', tags: ['Medical', 'Checkups'], timestamp: Date.now() - 50000, status: 'pending' },
  { id: '3', org: 'Water Aid', area: 'Hinjewadi', category: 'Water', people_affected: 300, description: 'Contaminated water supply, need fresh water tanks', urgency: 'critical', priority_score: 98, summary: 'Hinjewadi water supply contaminated; fresh water tanks needed for 300.', tags: ['Water', 'Health Hazard'], timestamp: Date.now() - 90000, status: 'assigned' },
  { id: '4', org: 'Teach For India', area: 'Viman Nagar', category: 'Education', people_affected: 40, description: 'Need volunteers for weekend classes', urgency: 'low', priority_score: 30, summary: 'Weekend class volunteers needed for 40 students in Viman Nagar.', tags: ['Education', 'Weekend'], timestamp: Date.now() - 150000, status: 'resolved' },
];

global.mockVolunteers = [
  { id: 'v1', name: 'Anjali Sharma', area: 'Kothrud', skills: ['Medical', 'Logistics'], hours_per_week: 10, languages: ['English', 'Marathi', 'Hindi'], transport: 'Car', status: 'active', created_at: Date.now() },
  { id: 'v2', name: 'Rohan Mehta', area: 'Dhankawadi', skills: ['Cooking', 'Heavy Lifting'], hours_per_week: 15, languages: ['English', 'Hindi'], transport: 'None', status: 'active', created_at: Date.now() },
  { id: 'v3', name: 'Priya Patil', area: 'Hinjewadi', skills: ['Teaching', 'Counseling'], hours_per_week: 5, languages: ['English', 'Marathi'], transport: 'Public', status: 'active', created_at: Date.now() },
  { id: 'v4', name: 'Vikram Singh', area: 'Viman Nagar', skills: ['Water Purification', 'Engineering'], hours_per_week: 20, languages: ['English', 'Hindi'], transport: 'Truck', status: 'inactive', created_at: Date.now() },
];

global.mockMatches = [
  { survey_id: '3', volunteer_name: 'Vikram Singh', score: 95, reason: 'AI Verified Match: Vikram Singh possesses the exact required skills for this task.', matched_at: Date.now() }
];

console.log('Mock local data seeded successfully.');
