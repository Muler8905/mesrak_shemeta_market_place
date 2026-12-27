import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <ShoppingBag size={38} />
      <p className={styles.code}>404</p>
      <h1>We couldn’t find that page</h1>
      <Link to="/"><ArrowLeft size={16} /> Back to Mesrak Market</Link>
    </main>
  );
}