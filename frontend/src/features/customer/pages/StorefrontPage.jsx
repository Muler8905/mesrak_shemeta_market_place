import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  CarFront,
  Grid2X2,
  House,
  Laptop,
  PackageCheck,
  Search,
  Shirt,
  ShoppingBasket,
  Smartphone,
  SprayCan,
  Sparkles,
  Star,
  Volleyball,
} from 'lucide-react';
import StorefrontLayout from '../../../components/layout/StorefrontLayout.jsx';
import { categories, products } from '../../../data/catalog.js';
import styles from './StorefrontPage.module.css';

const categoryIcons = {
  grid: Grid2X2,
  laptop: Laptop,
  shirt: Shirt,
  house: House,
  smartphone: Smartphone,
  spray: SprayCan,
  volleyball: Volleyball,
  car: CarFront,
  basket: ShoppingBasket,
};

const categoryColors = ['#5a28db', '#2578dd', '#ef7048', '#ee9341', '#3371dc', '#e55a6b', '#e77b35', '#ef6a42', '#31a66d'];

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}

export default function StorefrontPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All categories');
  const [cart, setCart] = useState([]);
  const [addedProduct, setAddedProduct] = useState('');

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch = !normalizedSearch || product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = selectedCategory === 'All categories' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  function addToCart(product) {
    setCart((items) => [...items, product.id]);
    setAddedProduct(product.id);
    window.setTimeout(() => setAddedProduct(''), 1400);
  }

  return (
    <StorefrontLayout cartCount={cart.length} search={search} onSearch={setSearch}>
      <div className={styles.page} id="home">
        <section className={styles.introGrid} aria-label="Welcome">
          <div className={styles.hero}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>MESRAK MARKET PICKS</span>
              <h1>Smart Shopping<br /><em>Bigger Savings!</em></h1>
              <p>Discover great finds from sellers you can trust.</p>
              <a className={styles.heroButton} href="#trending">Explore deals <ArrowRight size={17} /></a>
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
            <span className={styles.eyebrow}>THE MESRAK PROMISE</span>
            <h2>Why shop with us?</h2>
            <ul>
              <li><BadgeCheck size={19} /> Trusted sellers</li>
              <li><PackageCheck size={19} /> Careful delivery</li>
              <li><Star size={19} /> Great everyday finds</li>
              <li><Bike size={19} /> Easy order tracking</li>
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
                className={`${styles.categoryTile} ${selectedCategory === label ? styles.categorySelected : ''}`}
                onClick={() => setSelectedCategory(label)}
                aria-pressed={selectedCategory === label}
              >
                <Icon size={27} color={categoryColors[index]} strokeWidth={2.2} />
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
                <h2>{selectedCategory === 'All categories' ? 'Trending Products' : selectedCategory}</h2>
                <span className={styles.productTotal}>{visibleProducts.length}</span>
              </div>
              <a href="#categories">Browse categories <ArrowRight size={15} /></a>
            </div>

            {visibleProducts.length ? (
              <div className={styles.productGrid}>
                {visibleProducts.map((product) => (
                  <article className={styles.productCard} key={product.id}>
                    <div className={styles.productVisual}>
                      {product.badge && <span className={styles.productBadge}>{product.badge}</span>}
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
                <button type="button" onClick={() => { setSearch(''); setSelectedCategory('All categories'); }}>
                  Clear filters
                </button>
              </div>
            )}

            <section className={styles.lowerCategories} aria-label="Popular categories">
              <div className={styles.sectionHeading}>
                <div><span className={styles.headingIcon}><Grid2X2 size={18} /></span><h2>Popular categories</h2></div>
                <a href="#categories">See all <ArrowRight size={15} /></a>
              </div>
              <div className={styles.categoryPills}>
                {['Electronics', 'Fashion', 'Home & Living', 'Phones & Tablets'].map((label) => (
                  <button type="button" key={label} onClick={() => setSelectedCategory(label)}>{label}</button>
                ))}
              </div>
            </section>
          </div>

          <aside className={styles.rightRail}>
            <div className={styles.deliveryCard}>
              <div>
                <span className={styles.eyebrow}>YOUR ORDERS, IN MOTION</span>
                <h2>Stay in the loop</h2>
                <p>Order updates, from checkout to your door.</p>
              </div>
              <span className={styles.deliveryIcon}><Bike size={45} /></span>
              <a href="#home">Explore the market <ArrowRight size={14} /></a>
            </div>

            <div className={styles.assistantCard}>
              <div className={styles.assistantHeader}><Sparkles size={17} /><h2>AI Product Assistant</h2></div>
              <div className={styles.assistantMessage}>
                <span className={styles.botIcon}>✦</span>
                <p>Hi there! I can help you find the right product for your needs.</p>
              </div>
              <span className={styles.assistantPrompt}>Popular questions</span>
              <button type="button" onClick={() => { setSearch(''); setSelectedCategory('Electronics'); }}>
                <Search size={13} /> Browse electronics
              </button>
              <button type="button" onClick={() => { setSearch(''); setSelectedCategory('All categories'); }}>
                <Search size={13} /> Show trending products
              </button>
              <p className={styles.assistantNote}>Product answers will be connected to verified marketplace data in a later phase.</p>
            </div>
          </aside>
        </section>
      </div>
    </StorefrontLayout>
  );
}