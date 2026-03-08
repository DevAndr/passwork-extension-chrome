import { useState } from 'react';
import { useLogin, useRegister } from '../../hooks/useAuth.ts';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const login = useLogin();
  const register = useRegister();

  const mutation = isRegister ? register : login;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ email, password });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3 text-gray-100">
        {isRegister ? 'Регистрация' : 'Вход'}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2.5 border border-gray-700 rounded-lg text-sm outline-none transition-colors bg-gray-900 text-gray-100 placeholder-gray-500 focus:border-blue-500"
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-3 py-2.5 border border-gray-700 rounded-lg text-sm outline-none transition-colors bg-gray-900 text-gray-100 placeholder-gray-500 focus:border-blue-500"
        />

        {mutation.isError && (
          <div className="text-red-400 text-[13px] py-1.5">
            {isRegister ? 'Email уже зарегистрирован' : 'Неверные данные'}
          </div>
        )}

        <button
          type="submit"
          className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? '...' : isRegister ? 'Зарегистрироваться' : 'Войти'}
        </button>
      </form>

      <button
        className="bg-transparent text-blue-400 py-2 text-[13px] cursor-pointer hover:underline border-none"
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Регистрация'}
      </button>
    </div>
  );
}
