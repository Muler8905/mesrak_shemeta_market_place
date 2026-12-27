import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  CookingPot,
  Gamepad2,
  Grid2X2,
  Heart,
  Headphones,
  Laptop,
  MapPin,
  MoreHorizontal,
  Send,
  Search,
  ShoppingBasket,
  Sparkles,
  Star,
} from 'lucide-react';
import StorefrontLayout from '../../../components/layout/StorefrontLayout.jsx';
import { categories, products } from '../../../data/catalog.js';
import styles from './StorefrontPage.module.css';

const categoryIcons = {
  grid: '▦',
  laptop: '💻',
  shirt: '👕',
  house: '🏠',
  smartphone: '📱',
  spray: '🧴',
  volleyball: '⚽',
  car: '🚗',
  basket: '🧺',
  more: MoreHorizontal,
};

const categoryColors = ['#5a28db', '#2578dd', '#ef7048', '#ee9341', '#3371dc', '#e55a6b', '#e77b35', '#ef6a42', '#31a66d', '#4d2bd0'];
const popularCategories = [
  { label: 'Electronics', icon: Laptop },
  { label: 'Shoes', icon: '👟' },
  { label: 'Handbags', icon: '👜' },
  { label: 'Headphones', icon: Headphones },
  { label: 'Cookware', icon: CookingPot },
  { label: 'Gaming', icon: Gamepad2 },
];
const assistantQuestions = [
  'Which products are most sold?',
  'Compare these two products',
  'Find products under $100',
  'Is this product available?',
];

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}

export default function StorefrontPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [cart, setCart] = useState([]);
  const [addedProduct, setAddedProduct] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [assistantQuestion, setAssistantQuestion] = useState('');
  const [assistantReply, setAssistantReply] = useState('');

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const matchingProducts = products.filter((product) => {
      const matchesSearch = !normalizedSearch || product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    return matchingProducts.slice(0, showAllProducts ? matchingProducts.length : 4);
  }, [search, selectedCategory, showAllProducts]);

  function addToCart(product) {
    setCart((items) => [...items, product.id]);
    setAddedProduct(product.id);
    window.setTimeout(() => setAddedProduct(''), 1400);
  }

  function toggleFavorite(productId) {
    setFavorites((items) => (
      items.includes(productId) ? items.filter((item) => item !== productId) : [...items, productId]
    ));
  }

  function submitAssistantQuestion(event) {
    event.preventDefault();
    if (!assistantQuestion.trim()) return;
    setAssistantReply('The product assistant is coming soon. Search the catalog above to find available products.');
    setAssistantQuestion('');
  }

  return (
    <StorefrontLayout cartCount={cart.length} search={search} onSearch={setSearch}>
      <div className={styles.page} id="home">
        <section className={styles.introGrid} aria-label="Welcome">
          <div className={styles.hero}>
            <div className={styles.heroCopy}>
              <h1>Smart Shopping<br /><em>Bigger Savings!</em></h1>
              <p>Discover amazing products with<br />AI-powered assistance</p>
              <a className={styles.heroButton} href="#trending">Explore Deals <ArrowRight size={17} /></a>
            </div>
            <div className={styles.heroArt} aria-hidden="true">
              <span className={styles.orbit} />
              <span className={styles.heroBag}><ShoppingBasket size={86} strokeWidth={1.4} /></span>
              <span className={styles.heroTag}>%</span>
              <span className={styles.heroShield}><BadgeCheck size={38} /></span>
              <span className={styles.heroSparkle}>✦</span>
            </div>
            <div className={styles.heroDots} aria-hidden="true"><i /><i /><i /></div>
          </div>

          <aside className={styles.trustPanel}>
            <h2>Why Shop With Us?</h2>
            <ul>
              <li><BadgeCheck size={19} /> Secure &amp; Reliable</li>
              <li><BadgeCheck size={19} /> Fast Delivery</li>
              <li><BadgeCheck size={19} /> Best Prices</li>
              <li><BadgeCheck size={19} /> AI Product Assistant</li>
            </ul>
            <div className={styles.trustSeal}><BadgeCheck size={34} /></div>
          </aside>
        </section>

        <section className={styles.categoryStrip} id="categories" aria-label="Shop by category">
          {categories.map(({ label, icon }, index) => {
            const Icon = categoryIcons[icon];
            return (
              <button
                type="button"
                key={label}
                className={`${styles.categoryTile} ${selectedCategory === label && label !== 'All Categories' ? styles.categorySelected : ''}`}
                onClick={() => setSelectedCategory(label === 'More' ? 'All Categories' : label)}
                aria-pressed={label !== 'More' ? selectedCategory === label : undefined}
              >
                {typeof Icon === 'string'
                  ? <span className={styles.categoryEmoji} style={{ color: categoryColors[index] }}>{Icon}</span>
                  : <Icon size={27} color={categoryColors[index]} strokeWidth={2.2} />}
                <span>{label}</span>
              </button>
            );
          })}
        </section>

        <section className={styles.shoppingGrid} id="trending">
          <div className={styles.productArea}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.headingIcon}><Star size={19} fill="currentColor" /></span>
                <h2>{selectedCategory === 'All Categories' ? 'Trending Products' : selectedCategory}</h2>
              </div>
              <button type="button" onClick={() => setShowAllProducts((showAll) => !showAll)}>
                {showAllProducts ? 'Show Less' : 'View All'} <ArrowRight size={15} />
              </button>
            </div>

            {visibleProducts.length ? (
              <div className={styles.productGrid}>
                {visibleProducts.map((product) => (
                  <article className={styles.productCard} key={product.id}>
                    <div className={styles.productVisual}>
                      {product.badge && <span className={styles.productBadge}>{product.badge}</span>}
                        <button
                          className={`${styles.favoriteButton} ${favorites.includes(product.id) ? styles.favoriteActive : ''}`}
                          type="button"
                          aria-label={`${favorites.includes(product.id) ? 'Remove' : 'Add'} ${product.name} ${favorites.includes(product.id) ? 'from' : 'to'} wishlist`}
                          aria-pressed={favorites.includes(product.id)}
                          onClick={() => toggleFavorite(product.id)}
                        >
                          <Heart size={16} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
                        </button>
                      <img src={product.image} alt={product.imageAlt} loading="lazy" />
                    </div>
                    <div className={styles.productDetails}>
                      <p className={styles.productName}>{product.name}</p>
                      <div className={styles.rating} aria-label={`${product.rating} out of 5 stars`}>
                        <span aria-hidden="true">★★★★★</span><small>{product.rating.toFixed(1)}</small>
                      </div>
                      <div className={styles.priceRow}>
                        <strong>{formatPrice(product.price)}</strong>
                        {product.previousPrice && <del>{formatPrice(product.previousPrice)}</del>}
                      </div>
                      <button
                        className={`${styles.addButton} ${addedProduct === product.id ? styles.addedButton : ''}`}
                        type="button"
                        onClick={() => addToCart(product)}
                      >
                        <ShoppingBasket size={16} />
                        {addedProduct === product.id ? 'Added to cart' : 'Add to cart'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Search size={25} />
                <strong>No products found</strong>
                <span>Try another search or category.</span>
                <button type="button" onClick={() => { setSearch(''); setSelectedCategory('All Categories'); }}>
                  Clear filters
                </button>
              </div>
            )}

            <section className={styles.lowerCategories} aria-label="Top categories">
              <div className={styles.sectionHeading}>
                <div><span className={styles.headingIcon}><Grid2X2 size={18} /></span><h2>Top Categories</h2></div>
                <a href="#categories">View All <ArrowRight size={15} /></a>
              </div>
              <div className={styles.categoryShowcase}>
                {popularCategories.map(({ label, icon: Icon }) => (
                  <button type="button" className={styles.showcaseCard} key={label} onClick={() => setSelectedCategory(label)}>
                    {typeof Icon === 'string'
                      ? <span className={styles.showcaseEmoji}>{Icon}</span>
                      : <Icon className={styles.showcaseIcon} size={39} strokeWidth={1.6} />}
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className={styles.rightRail}>
            <div className={styles.deliveryCard}>
              <div>
                <h2>Track Your Orders<br />in Real-Time</h2>
                <p>Stay updated on your orders anytime!</p>
              </div>
              <span className={styles.deliveryMap} aria-hidden="true"><MapPin size={25} /></span>
              <span className={styles.deliveryIcon} aria-hidden="true"><Bike size={49} /></span>
              <a href="#home">Track Order <ArrowRight size={14} /></a>
            </div>

            <div className={styles.assistantCard}>
              <div className={styles.assistantHeader}>
                <Sparkles size={17} />
                <h2>AI Product Assistant</h2>
                <span aria-hidden="true">−　×</span>
              </div>
              <div className={styles.assistantMessage}>
                <span className={styles.botIcon} aria-hidden="true">🤖</span>
                <p><strong>Hello! 👋</strong><br />How can I help you today? You can ask about products, compare items, or check availability.</p>
              </div>
              {assistantReply && <p className={styles.assistantReply}>{assistantReply}</p>}
              <div className={styles.assistantQuestions}>
                {assistantQuestions.map((question) => (
                  <button type="button" key={question} onClick={() => setAssistantQuestion(question)}>
                    <Search size={12} /> {question}
                  </button>
                ))}
              </div>
              <form className={styles.assistantInput} onSubmit={submitAssistantQuestion}>
                <input
                  aria-label="Ask the product assistant"
                  placeholder="Type your question..."
                  value={assistantQuestion}
                  onChange={(event) => setAssistantQuestion(event.target.value)}
                />
                <button type="submit" aria-label="Send question"><Send size={15} /></button>
              </form>
            </div>
          </aside>
        </section>
      </div>
    </StorefrontLayout>
  );
}