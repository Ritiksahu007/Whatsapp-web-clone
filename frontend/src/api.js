// frontend/src/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Backend URL
});

export const fetchMessages = () => API.get('/messages');
export const fetchMessagesByWaId = (wa_id) => API.get(`/messages/${wa_id}`);
export const sendMessage = (data) => API.post('/messages', data);
