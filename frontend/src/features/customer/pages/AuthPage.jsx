import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Search,
  ShoppingBag,
  ShoppingCart,
  Truck,
  UserRound,
} from 'lucide-react';
import styles from './AuthPage.module.css';

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const isRegister = location.pathname === '/register';
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.');
      return;
    }

    if (isRegister) {
      if (!form.name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setError('');
    navigate('/');
  }

  return (
    <div className={styles.authPage}>
      <header className={styles.header}>
        <Link className={styles.brand} to="/" aria-label="Mesrak Market home">
          <span className={styles.brandMark}><ShoppingBag size={23} strokeWidth={2.4} /></span>
          <span className={styles.brandText}>
            <strong>Mesrak Market</strong>
            <small>Shop Smart · Live Better</small>
          </span>
        </Link>

        <label className={styles.searchBox}>
          <span className={styles.visuallyHidden}>Search products</span>
          <input type="search" placeholder="Search products..." />
          <button type="button" aria-label="Search"><Search size={19} /></button>
        </label>

        <div className={styles.headerActions}>
          <div className={styles.shipping}>
            <Truck size={29} />
            <span><strong>Free shipping</strong><small>On orders over $50</small></span>
          </div>
          <button className={styles.iconButton} type="button" aria-label="Notifications">
            <Bell size={21} />
            <span className={styles.notificationDot}>2</span>
          </button>
          <button className={styles.cartButton} type="button" aria-label="Shopping cart">
            <ShoppingCart size={21} />
            <span className={styles.notificationDot}>3</span>
          </button>
          <button className={styles.accountButton} type="button" aria-label="Account">
            <span className={styles.avatar}><UserRound size={18} /></span>
            <ChevronDown size={15} />
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.authGrid}>
          <aside className={styles.welcomePanel}>
            <div className={styles.brandLockup}>
              <span className={styles.largeBrandMark}><ShoppingBag size={38} strokeWidth={2.2} /></span>
              <strong>Mesrak Market</strong>
              <small>Shop Smart · Live Better</small>
            </div>

            <h1>{isRegister ? 'Join Mesrak Market' : 'Welcome Back!'}</h1>
            <p>{isRegister ? 'Create your account and start shopping today!' : 'Sign in to continue your smart shopping journey'}</p>

            <div className={styles.promoArt} aria-hidden="true">
              <div className={styles.giftTag}>%</div>
              <div className={styles.cartGroup}>
                <div className={styles.bagBag}>🛍️</div>
                <div className={styles.shoppingCartIcon}>🛒</div>
              </div>
              <div className={styles.heartTag}>♥</div>
            </div>
          </aside>

          {isRegister ? (
            <section className={styles.formPanel} aria-labelledby="register-heading">
              <div className={styles.storeArt} aria-hidden="true">
                <div className={styles.storeAwning}><i /><i /><i /><i /><i /></div>
                <div className={styles.storeBody}>
                  <div className={styles.storeDoor}><span>🛍️</span></div>
                  <div className={styles.storePlant}>♣</div>
                </div>
                <div className={styles.storeStand}><span /><span /></div>
              </div>

              <div className={styles.formColumn}>
                <h2 id="register-heading">Create Account</h2>
                <p className={styles.formSubtitle}>Join Mesrak Market and enjoy smart shopping</p>
                <form className={styles.form} onSubmit={submit}>
                  <label className={styles.field}>
                    <span className={styles.visuallyHidden}>Full name</span>
                    <UserRound size={17} />
                    <input name="name" value={form.name} onChange={updateField} placeholder="Full Name" autoComplete="name" />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.visuallyHidden}>Email address</span>
                    <Mail size={17} />
                    <input name="email" value={form.email} onChange={updateField} type="email" placeholder="Email Address" autoComplete="email" />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.visuallyHidden}>Password</span>
                    <LockKeyhole size={17} />
                    <input name="password" value={form.password} onChange={updateField} type={showPassword ? 'text' : 'password'} placeholder="Password" autoComplete="new-password" />
                    <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </label>
                  <label className={styles.field}>
                    <span className={styles.visuallyHidden}>Confirm password</span>
                    <LockKeyhole size={17} />
                    <input name="confirmPassword" value={form.confirmPassword} onChange={updateField} type={showPassword ? 'text' : 'password'} placeholder="Confirm Password" autoComplete="new-password" />
                  </label>
                  {error && <p className={styles.error}>{error}</p>}
                  <button className={styles.primaryButton} type="submit">Register <span>→</span></button>
                </form>
                <p className={styles.switchText}>Already have an account? <Link to="/login">Login</Link></p>
              </div>
            </section>
          ) : (
            <section className={styles.formPanel} aria-labelledby="login-heading">
              <div className={styles.formColumn}>
                <h2 id="login-heading">Customer Login</h2>
                <p className={styles.formSubtitle}>Access your account</p>
                <form className={styles.form} onSubmit={submit}>
                  <label className={styles.field}>
                    <span className={styles.visuallyHidden}>Email address</span>
                    <Mail size={17} />
                    <input name="email" value={form.email} onChange={updateField} type="email" placeholder="Email Address" autoComplete="email" />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.visuallyHidden}>Password</span>
                    <LockKeyhole size={17} />
                    <input name="password" value={form.password} onChange={updateField} type={showPassword ? 'text' : 'password'} placeholder="Password" autoComplete="current-password" />
                    <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </label>
                  <div className={styles.formOptions}>
                    <label><input type="checkbox" /> <span>Remember Me</span></label>
                    <button type="button">Forgot Password?</button>
                  </div>
                  {error && <p className={styles.error}>{error}</p>}
                  <button className={styles.primaryButton} type="submit">Sign In <span>→</span></button>
                </form>

                <div className={styles.divider}><span>or continue with</span></div>
                <div className={styles.socialButtons}>
                  <button type="button" aria-label="Continue with Google"><span className={styles.google}>G</span></button>
                  <button type="button" aria-label="Continue with Facebook"><span className={styles.facebook}>f</span></button>
                  <button type="button" aria-label="Continue with Apple"><span className={styles.apple}>●</span></button>
                </div>
                <p className={styles.switchText}>Don't have an account? <Link to="/register">Register Here</Link></p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
