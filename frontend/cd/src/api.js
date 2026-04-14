import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getReportData = () => api.get('/select');
export const getUsers = () => api.get('/select');
export const createUser = (user) => api.post('/insert', user);
export const updateUser = (id, user) => api.put(`/update/${id}`, user);
export const deleteUser = (id) => api.delete(`/delete/${id}`);

export default api;
