import { useState } from 'react';
import type { PasswordEntry } from '../../api/passwords.ts';
import { decrypt } from '../../crypto/crypto.ts';
import { getMasterKey, getEncryptionSalt } from '../../storage/storage.ts';
import {Copy, Eye, EyeOff, PencilLine} from "lucide-react";

interface Props {
  entry: PasswordEntry;
}

export default function PasswordItem({ entry }: Props) {
  const [revealed, setRevealed] = useState(false);
  const [decryptedPassword, setDecryptedPassword] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const revealPassword = async () => {
    if (revealed) {
      setRevealed(false);
      return;
    }
    const masterKey = await getMasterKey();
    const salt = await getEncryptionSalt();
    if (!masterKey || !salt) return;

    try {
      const plain = await decrypt(entry.encryptedPassword, masterKey, salt);
      setDecryptedPassword(plain);
      setRevealed(true);
    } catch {
      setDecryptedPassword('Ошибка расшифровки');
      setRevealed(true);
    }
  };

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  const copyPassword = async () => {
    const masterKey = await getMasterKey();
    const salt = await getEncryptionSalt();
    if (!masterKey || !salt) return;

    try {
      const plain = await decrypt(entry.encryptedPassword, masterKey, salt);
      await copyToClipboard(plain, 'password');
    } catch {
      /* ignore */
    }
  };

  const fillOnPage = async () => {
    const masterKey = await getMasterKey();
    const salt = await getEncryptionSalt();
    if (!masterKey || !salt) return;

    try {
      const plain = await decrypt(entry.encryptedPassword, masterKey, salt);
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab.id) {
        chrome.tabs.sendMessage(tab.id, {
          type: 'FILL_CREDENTIALS',
          username: entry.username ?? '',
          password: plain,
        });
        window.close();
      }
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="relative bg-mist-900 border border-mist-700 rounded-lg px-3 py-2.5">
      <div className="flex justify-between items-start gap-2">
        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
          <span className="font-semibold text-sm text-gray-100">{entry.title}</span>
          {entry.username && (
            <span
              className="text-xs text-blue-400 cursor-pointer truncate hover:underline"
              onClick={() => copyToClipboard(entry.username!, 'username')}
              title="Копировать логин"
            >
              {entry.username}
            </span>
          )}
          {entry.url && (
            <span className="text-[11px] text-gray-500 truncate">
              {new URL(entry.url).hostname}
            </span>
          )}
        </div>
        <div className="flex gap-0.5 shrink-0">
          <button
            className="bg-transparent border-none p-1 text-base cursor-pointer rounded text-gray-400 hover:bg-gray-800 hover:text-gray-100"
            onClick={fillOnPage}
            title="Заполнить на странице"
          >
            <PencilLine className='size-4 text-mist-500 hover:text-mist-400'/>
          </button>
          <button
            className="bg-transparent border-none p-1 text-base cursor-pointer rounded text-gray-400 hover:bg-gray-800 hover:text-gray-100"
            onClick={copyPassword}
            title="Копировать пароль"
          >
            {copied === 'password' ? 'Copied' : <Copy className='size-4 text-mist-500 hover:text-mist-400'/>}
          </button>
          <button
            className="bg-transparent border-none p-1 text-base cursor-pointer rounded text-gray-400 hover:bg-gray-800 hover:text-gray-100"
            onClick={revealPassword}
            title="Показать пароль"
          >
            {revealed ? <EyeOff className='size-4 text-mist-500 hover:text-mist-400'/> : <Eye className='size-4 text-mist-500 hover:text-mist-400'/>}
          </button>
        </div>
      </div>

      {revealed && (
        <div className="mt-1.5 px-2 py-1.5 bg-gray-800 rounded font-mono text-[13px] break-all text-gray-200">
          {decryptedPassword}
        </div>
      )}
      {copied === 'username' && (
        <div className="absolute -bottom-1 right-2 bg-green-700 text-white text-[11px] px-2 py-0.5 rounded">
          Скопировано
        </div>
      )}
    </div>
  );
}
