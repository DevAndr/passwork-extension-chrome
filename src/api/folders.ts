import client from './client.ts';

export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  children?: Folder[];
  _count?: { passwords: number };
}

export const foldersApi = {
  getAll() {
    return client.get<Folder[]>('/folders');
  },

  getOne(id: string) {
    return client.get<Folder>(`/folders/${id}`);
  },

  create(name: string, parentId?: string) {
    return client.post<Folder>('/folders', { name, parentId });
  },

  update(id: string, data: { name?: string; parentId?: string }) {
    return client.patch<Folder>(`/folders/${id}`, data);
  },

  delete(id: string) {
    return client.delete(`/folders/${id}`);
  },
};
