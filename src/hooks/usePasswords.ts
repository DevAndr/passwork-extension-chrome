import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { passwordsApi } from '../api/passwords.ts';
import type { CreatePasswordData } from '../api/passwords.ts';
import { encrypt } from '../crypto/crypto.ts';
import { getMasterKey, getEncryptionSalt } from '../storage/storage.ts';

export function usePasswords(search?: string, folderId?: string) {
  return useQuery({
    queryKey: ['passwords', search, folderId],
    queryFn: () =>
      passwordsApi
        .getAll({ search: search || undefined, folderId: folderId || undefined })
        .then((r) => r.data),
  });
}

export function useCreatePassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      url?: string;
      username?: string;
      password: string;
      notes?: string;
      folderId?: string;
      tagIds?: string[];
    }) => {
      const masterKey = await getMasterKey();
      const salt = await getEncryptionSalt();
      if (!masterKey || !salt) throw new Error('Master key not set');

      const payload: CreatePasswordData = {
        title: data.title,
        url: data.url,
        username: data.username,
        encryptedPassword: await encrypt(data.password, masterKey, salt),
        folderId: data.folderId,
        tagIds: data.tagIds,
      };

      if (data.notes) {
        payload.encryptedNotes = await encrypt(data.notes, masterKey, salt);
      }

      return passwordsApi.create(payload).then((r) => r.data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passwords'] });
    },
  });
}

export function useDeletePassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => passwordsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['passwords'] });
    },
  });
}
