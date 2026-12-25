import { Route, Routes } from 'react-router-dom';
import StorefrontPage from '../features/customer/pages/StorefrontPage.jsx';
import NotFoundPage from '../features/customer/pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}