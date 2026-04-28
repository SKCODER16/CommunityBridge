import axios from 'axios';

const API_BASE = 'https://communitybridge.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE,
});

export const fetchDashboardStats = () => api.get('/stats');
export const fetchSurveys = () => api.get('/surveys');
export const submitSurvey = (data) => api.post('/surveys', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const fetchVolunteers = () => api.get('/volunteers');
export const addVolunteer = (data) => api.post('/volunteers', data);
export const runMatch = (survey_id, volunteers_needed = 3) => api.post('/match', { survey_id, volunteers_needed });

export default api;
