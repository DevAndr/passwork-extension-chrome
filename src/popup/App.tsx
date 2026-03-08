import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router';
import { isAuthenticated, hasMasterKey } from '../storage/storage.ts';
import LoginPage from './pages/LoginPage.tsx';
import MasterKeyPage from './pages/MasterKeyPage.tsx';
import PasswordsPage from './pages/PasswordsPage.tsx';

function AppRoutes() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const authed = await isAuthenticated();
      const hasMK = await hasMasterKey();

      if (!authed) {
        navigate('/login', { replace: true });
      } else if (!hasMK) {
        navigate('/master-key', { replace: true });
      } else {
        navigate('/passwords', { replace: true });
      }
      setLoading(false);
    })();
  }, [navigate]);

  if (loading) return null;

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/master-key" element={<MasterKeyPage />} />
      <Route path="/passwords" element={<PasswordsPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return <AppRoutes />;
}
