import { Route, Routes } from 'react-router-dom';
import AuthPage from '../features/customer/pages/AuthPage.jsx';
import StorefrontPage from '../features/customer/pages/StorefrontPage.jsx';
import NotFoundPage from '../features/customer/pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontPage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}