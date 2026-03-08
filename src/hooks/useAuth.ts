import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/auth.ts';
import {
  setTokens,
  setEncryptionSalt,
  clearAuth,
  getTokens,
  setMasterKey,
  getMasterKey,
  getEncryptionSalt,
} from '../storage/storage.ts';
import { useNavigate } from 'react-router';

export function useUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => authApi.me().then((r) => r.data),
    retry: false,
  });
}

export function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      const { data } = await authApi.login(email, password);
      await setTokens(data.accessToken, data.refreshToken);
      await setEncryptionSalt(data.encryptionSalt);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      navigate('/master-key');
    },
  });
}

export function useRegister() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      const { data } = await authApi.register(email, password);
      await setTokens(data.accessToken, data.refreshToken);
      await setEncryptionSalt(data.encryptionSalt);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      navigate('/master-key');
    },
  });
}

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const tokens = await getTokens();
      if (tokens?.refreshToken) {
        await authApi.logout(tokens.refreshToken).catch(() => {});
      }
      await clearAuth();
    },
    onSuccess: () => {
      queryClient.clear();
      navigate('/login');
    },
  });
}

export function useSubmitMasterKey() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (masterKey: string) => {
      await setMasterKey(masterKey);
    },
    onSuccess: () => {
      navigate('/passwords');
    },
  });
}

export function useMasterKey() {
  return useQuery({
    queryKey: ['masterKey'],
    queryFn: getMasterKey,
  });
}

export function useEncryptionSalt() {
  return useQuery({
    queryKey: ['encryptionSalt'],
    queryFn: getEncryptionSalt,
  });
}
