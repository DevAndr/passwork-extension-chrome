import axios from 'axios';
import { getTokens, setTokens, clearAuth } from '../storage/storage.ts';

const API_BASE =  (import.meta.env.VITE_API_URL ?? "http://localhost:3030/api/");

const client = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.request.use(async (config) => {
  const tokens = await getTokens();
  if (tokens?.accessToken) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const tokens = await getTokens();
      if (tokens?.refreshToken) {
        try {
          const { data } = await axios.post(`${API_BASE}/auth/refresh`, {
            refreshToken: tokens.refreshToken,
          });
          await setTokens(data.accessToken, data.refreshToken);
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return client(original);
        } catch {
          await clearAuth();
        }
      }
    }
    return Promise.reject(error);
  }
);

export default client;
