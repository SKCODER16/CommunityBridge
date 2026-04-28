import axios from 'axios';
const api = axios.create({
  baseURL: 'https://communitybridge.onrender.com/api'
});
export default api;
