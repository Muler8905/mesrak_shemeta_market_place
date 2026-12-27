import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Truck,
  Grid2X2,
  Heart,
  House,
  ListFilter,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  UserRound,
} from 'lucide-react';
import styles from './StorefrontLayout.module.css';

const navigation = [
  { label: 'Home', icon: House, target: 'home' },
  { label: 'All Categories', icon: ListFilter, target: 'categories' },
  { label: 'Best Deals', icon: Sparkles, target: 'trending' },
  { label: 'My Orders', icon: ShoppingBag, future: true },
  { label: 'My Cart', icon: ShoppingCart, future: true },
  { label: 'Wishlist', icon: Heart, future: true },
  { label: 'AI Assistant', icon: Sparkles, future: true },
  { label: 'Seller Center', icon: Store, future: true },
  { label: 'Admin Panel', icon: Grid2X2, future: true },
];

export default function StorefrontLayout({ children, cartCount, search, onSearch }) {
  const [active, setActive] = useState('Home');
  const navigateTo = useNavigate();

  function navigate(label, target) {
    setActive(label);
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="Mesrak Market home">
          <span className={styles.brandMark}>
            <ShoppingBag size={23} strokeWidth={2.4} />
          </span>
          <span className={styles.brandText}>
            <strong>Mesrak Market</strong>
            <small>Shop Smart · Live Better</small>
          </span>
        </a>

        <label className={styles.searchBox}>
          <span className={styles.visuallyHidden}>Search products</span>
          <input
            type="search"
            placeholder="Search for products..."
            value={search}
            onChange={(event) => onSearch(event.target.value)}
          />
          <span className={styles.searchButton}><Search size={19} aria-hidden="true" /></span>
        </label>

        <div className={styles.headerActions}>
          <div className={styles.shipping}>
            <Truck className={styles.truck} size={29} aria-hidden="true" />
            <span><strong>Free shipping</strong><small>On orders over $50</small></span>
          </div>
          <button className={styles.iconButton} type="button" aria-label="Notifications">
            <Bell size={21} />
            <span className={styles.notificationDot}>2</span>
          </button>
          <button className={styles.accountButton} type="button" onClick={() => navigateTo('/login')}>
            <span className={styles.avatar}><UserRound size={18} /></span>
            <span className={styles.accountName}>Hello, Muluken</span>
            <ChevronDown size={15} />
          </button>
        </div>
      </header>

      <div className={styles.body}>
        <aside className={styles.sidebar} aria-label="Main navigation">
          <div className={styles.navigationPanel}>
            <nav className={styles.navList}>
              {navigation.map(({ label, icon: Icon, target, future }) => (
                <button
                  className={`${styles.navItem} ${active === label ? styles.navActive : ''} ${future ? styles.navFuture : ''}`}
                  type="button"
                  key={label}
                  onClick={() => navigate(label, target)}
                  aria-current={active === label ? 'page' : undefined}
                  aria-disabled={future || undefined}
                >
                  <Icon size={19} strokeWidth={2.1} />
                  <span>{label}</span>
                  {label === 'My Cart' && cartCount > 0 && <span className={styles.navCount}>{cartCount}</span>}
                </button>
              ))}
            </nav>

            <div className={styles.navDivider} />
            <button className={styles.navItem} type="button" onClick={() => navigate('Help & Support')}>
              <CircleHelp size={19} />
              <span>Help &amp; Support</span>
            </button>
            <button className={styles.navItem} type="button" onClick={() => navigate('Settings')}>
              <Settings size={19} />
              <span>Settings</span>
            </button>
          </div>

          <div className={styles.promo}>
            <span className={styles.promoGift} aria-hidden="true">🎁</span>
            <strong>Get 10% OFF<br />on your first order!</strong>
            <button type="button" onClick={() => navigate('Best Deals', 'trending')}>Shop Now <span>→</span></button>
          </div>
        </aside>

        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}