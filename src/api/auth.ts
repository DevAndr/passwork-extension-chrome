import client from './client.ts';

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  encryptionSalt: string;
}

export interface User {
  id: string;
  email: string;
}

export const authApi = {
  login(email: string, password: string) {
    return client.post<AuthResponse>('/auth/login', { email, password });
  },

  register(email: string, password: string) {
    return client.post<AuthResponse>('/auth/register', { email, password });
  },

  refresh(refreshToken: string) {
    return client.post<AuthResponse>('/auth/refresh', { refreshToken });
  },

  logout(refreshToken: string) {
    return client.post('/auth/logout', { refreshToken });
  },

  me() {
    return client.get<User>('/auth/me');
  },
};
