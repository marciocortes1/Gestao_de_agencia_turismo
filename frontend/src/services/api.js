import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001', // sua URL backend
});

// Função para setar o token no header Authorization
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

export default api;
