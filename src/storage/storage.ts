interface StoredTokens {
  accessToken: string;
  refreshToken: string;
}

export async function getTokens(): Promise<StoredTokens | null> {
  const result = await chrome.storage.local.get(['accessToken', 'refreshToken']);
  if (result.accessToken && result.refreshToken) {
    return {
      accessToken: result.accessToken as string,
      refreshToken: result.refreshToken as string,
    };
  }
  return null;
}

export async function setTokens(accessToken: string, refreshToken: string): Promise<void> {
  await chrome.storage.local.set({ accessToken, refreshToken });
}

export async function getEncryptionSalt(): Promise<string | null> {
  const result = await chrome.storage.local.get('encryptionSalt');
  return (result.encryptionSalt as string) ?? null;
}

export async function setEncryptionSalt(salt: string): Promise<void> {
  await chrome.storage.local.set({ encryptionSalt: salt });
}

export async function getMasterKey(): Promise<string | null> {
  const result = await chrome.storage.session.get('masterKey');
  return (result.masterKey as string) ?? null;
}

export async function setMasterKey(key: string): Promise<void> {
  await chrome.storage.session.set({ masterKey: key });
}

export async function clearAuth(): Promise<void> {
  await chrome.storage.local.remove(['accessToken', 'refreshToken', 'encryptionSalt']);
  await chrome.storage.session.remove('masterKey');
}

export async function isAuthenticated(): Promise<boolean> {
  const tokens = await getTokens();
  return tokens !== null;
}

export async function hasMasterKey(): Promise<boolean> {
  const key = await getMasterKey();
  return key !== null;
}
