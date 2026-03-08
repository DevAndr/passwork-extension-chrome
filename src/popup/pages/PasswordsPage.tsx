import { useState } from 'react';
import { usePasswords } from '../../hooks/usePasswords.ts';
import { useLogout } from '../../hooks/useAuth.ts';
import PasswordItem from '../components/PasswordItem.tsx';
import Logo from "../components/Logo.tsx";
import {Loader2} from "lucide-react";

export default function PasswordsPage() {
  const [search, setSearch] = useState('');
  const { data: passwords, isLoading } = usePasswords(search);
  const logout = useLogout();

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-1">
        <Logo />
        <button
          className="px-3 py-1.5 text-xs bg-red-900 text-white rounded-lg cursor-pointer transition-colors hover:bg-red-500"
          onClick={() => logout.mutate()}
        >
          Выйти
        </button>
      </div>

      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-3 py-2.5 border border-gray-700 rounded-lg text-sm outline-none transition-colors bg-mist-900 text-gray-100 placeholder-mist-500 focus:border-blue-500 mb-3"
      />

      <div className="flex flex-col gap-1.5">
        {isLoading && <div className="text-gray-400 text-[13px] flex items-center justify-center h-full"><Loader2 className='size-4 animate-spin'/></div>}

        {!isLoading && passwords?.length === 0 && (
          <div className="text-gray-400 text-[13px]">Нет паролей</div>
        )}

        {passwords?.map((entry) => (
          <PasswordItem key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}
