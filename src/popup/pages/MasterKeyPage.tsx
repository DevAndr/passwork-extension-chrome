import { useState } from 'react';
import { useSubmitMasterKey } from '../../hooks/useAuth.ts';

export default function MasterKeyPage() {
  const [masterKey, setMasterKey] = useState('');
  const submit = useSubmitMasterKey();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (masterKey.trim()) {
      submit.mutate(masterKey);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3 text-gray-100">Мастер-ключ</h2>
      <p className="text-gray-400 text-[13px] mb-3">
        Введите мастер-ключ для расшифровки паролей
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
        <input
          type="password"
          placeholder="Мастер-ключ"
          value={masterKey}
          onChange={(e) => setMasterKey(e.target.value)}
          required
          className="w-full px-3 py-2.5 border border-gray-700 rounded-lg text-sm outline-none transition-colors bg-gray-900 text-gray-100 placeholder-gray-500 focus:border-blue-500"
          autoFocus
        />

        <button
          type="submit"
          className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={submit.isPending}
        >
          {submit.isPending ? '...' : 'Разблокировать'}
        </button>
      </form>
    </div>
  );
}
