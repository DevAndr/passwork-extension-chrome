import client from './client.ts';

export interface PasswordEntry {
  id: string;
  title: string;
  url?: string;
  username?: string;
  encryptedPassword: string;
  encryptedNotes?: string;
  folderId?: string;
  tagIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreatePasswordData {
  title: string;
  url?: string;
  username?: string;
  encryptedPassword: string;
  encryptedNotes?: string;
  folderId?: string;
  tagIds?: string[];
}

export interface UpdatePasswordData {
  title?: string;
  url?: string;
  username?: string;
  encryptedPassword?: string;
  encryptedNotes?: string;
  folderId?: string;
  tagIds?: string[];
}

export const passwordsApi = {
  getAll(params?: { search?: string; folderId?: string }) {
    return client.get<PasswordEntry[]>('/passwords', { params });
  },

  getOne(id: string) {
    return client.get<PasswordEntry>(`/passwords/${id}`);
  },

  create(data: CreatePasswordData) {
    return client.post<PasswordEntry>('/passwords', data);
  },

  update(id: string, data: UpdatePasswordData) {
    return client.patch<PasswordEntry>(`/passwords/${id}`, data);
  },

  delete(id: string) {
    return client.delete(`/passwords/${id}`);
  },
};
