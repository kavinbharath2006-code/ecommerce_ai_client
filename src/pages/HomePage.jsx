import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import api from "../api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";
import ProdCard from "../components/ProdCard";
import NewsletterSection from "../components/NewsletterSection";

/* ── DATA ── */
const CATS = [
  { label: "Women", emoji: "👗", to: "/women" },
  { label: "Men", emoji: "👔", to: "/men" },
  { label: "Kids", emoji: "🎒", to: "/kids" },
  { label: "Sport", emoji: "🏃", to: "/sports" },
  { label: "Home", emoji: "🏠", to: "/" },
  { label: "Sale", emoji: "🏷️", to: "/sale" },
  { label: "Trend", emoji: "✨", to: "/trend" },
  { label: "Basics", emoji: "🧢", to: "/basics" },
];

const TESTIMONIALS = [
  { text: "Love the quality and fit! Ordered three shirts and they all arrived beautifully packaged. Will definitely be ordering again soon.", name: "Priya R.", role: "Mumbai", rating: 5, avatar: "👩" },
  { text: "Best online fashion experience I've had in India. The sale prices are unreal and delivery was faster than expected!", name: "Rahul M.", role: "Bengaluru", rating: 5, avatar: "👨" },
  { text: "The wide-leg trousers are exactly as shown — perfect fall and great material. QUITEX never disappoints with their basics.", name: "Sneha K.", role: "Chennai", rating: 5, avatar: "👩‍💼" },
];

const PROMO_ITEMS = [
  "Free Shipping Above ₹1,999", "New Arrivals Every Week", "Up to 70% Off in Sale",
  "Easy 30-Day Returns", "Exclusive Member Discounts", "Click & Collect Available",
  "Free Shipping Above ₹1,999", "New Arrivals Every Week", "Up to 70% Off in Sale",
  "Easy 30-Day Returns", "Exclusive Member Discounts", "Click & Collect Available",
];

function useCountdown() {
  const end = useRef(Date.now() + (7 * 3600 + 42 * 60 + 33) * 1000);
  const [t, setT] = useState({ h: 7, m: 42, s: 33 });
  useEffect(() => {
    const id = setInterval(() => {
      const d = Math.max(0, Math.floor((end.current - Date.now()) / 1000));
      setT({ h: Math.floor(d / 3600), m: Math.floor((d % 3600) / 60), s: d % 60 });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add("visible"), delay); obs.disconnect(); }
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const pad = n => String(n).padStart(2, "0");

export default function HomePage({ user, onLogout }) {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wished, setWished] = useState(new Set());
  const [tab, setTab] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const { h, m, s } = useCountdown();

  const r1 = useReveal(0), r2 = useReveal(50), r3 = useReveal(0);

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.getProducts();
        if (res.success) {
          setProducts(res.data.products || []);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setProductsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Fetch cart if user is logged in
  useEffect(() => {
    const fetchCart = async () => {
      if (!user) return;
      try {
        const res = await api.getCart();
        if (res.success && res.data) {
          const cartItems = res.data.cart?.items?.map(item => ({
            _id: item._id,
            productId: item.product?._id,
            name: item.product?.name,
            brand: item.product?.brand || 'QUITEX',
            price: item.product?.price,
            emoji: item.product?.emoji || '👕',
            quantity: item.quantity
          })) || [];
          setCart(cartItems);
        }
      } catch (err) {
        console.error('Failed to fetch cart:', err);
      }
    };
    fetchCart();
  }, [user]);

  // Fetch wishlist on mount
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await api.getWishlist();
        if (res.success && res.data) {
          const wishlistIds = new Set(res.data.wishlist?.products?.map(p => p._id) || []);
          setWished(wishlistIds);
        }
      } catch (err) {
        console.error('Failed to fetch wishlist:', err);
      }
    };
    fetchWishlist();
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const addToCart = async (p) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    try {
      const res = await api.addToCart({ productId: p._id, quantity: 1 });
      if (res.success) {
        const cartRes = await api.getCart();
        if (cartRes.success && cartRes.data) {
          const cartItems = cartRes.data.cart?.items?.map(item => ({
            _id: item._id,
            productId: item.product?._id,
            name: item.product?.name,
            brand: item.product?.brand || 'QUITEX',
            price: item.product?.price,
            emoji: item.product?.emoji || '👕',
            quantity: item.quantity
          })) || [];
          setCart(cartItems);
        }
      }
    } catch (err) {
      console.error('Failed to add to cart:', err);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const res = await api.removeFromCart(itemId);
      if (res.success) {
        setCart(c => c.filter(i => i._id !== itemId));
      }
    } catch (err) {
      console.error('Failed to remove from cart:', err);
    }
  };

  const toggleWish = async (productId) => {
    if (!user) {
      alert('Please login to use wishlist');
      return;
    }
    try {
      const res = await api.toggleWishlist(productId);
      if (res.success) {
        const wishRes = await api.getWishlist();
        if (wishRes.success && wishRes.data) {
          const wishlistIds = new Set(wishRes.data.wishlist?.products?.map(p => p._id) || []);
          setWished(wishlistIds);
        }
      }
    } catch (err) {
      console.error('Failed to toggle wishlist:', err);
    }
  };

  // Client-side filtering by tab
  const filtered = tab === "all" ? products : products.filter(p => p.tab === tab);

  return (
    <div className="home-page">
      <Navbar 
        user={user} 
        onLogout={onLogout} 
        cartCount={cart.length} 
        onCartOpen={() => setCartOpen(true)} 
        scrolled={scrolled} 
      />

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-panel hero-panel-1">
          <div className="hero-panel-bg">👗</div>
          <div className="hero-tag white">H&amp;M Collection 2025</div>
          <h1 className="hero-h1">
            <span className="block">New</span>
            <span className="block">Season,</span>
            <span className="block red-accent">New You.</span>
          </h1>
          <p className="hero-desc">
            Discover the latest trends in fashion. Fresh styles for every occasion, every budget.
          </p>
          <Link to="/women">
            <button className="hero-btn hero-btn-white">Shop Women</button>
          </Link>
        </div>
        <div className="hero-panel hero-panel-2">
          <div className="hero-panel-bg">👔</div>
          <div className="hero-tag red">Up to 50% Off</div>
          <h1 className="hero-h1">
            <span className="block">Season</span>
            <span className="block">End</span>
            <span className="block">Sale.</span>
          </h1>
          <p className="hero-desc" style={{ color: "#737373" }}>
            Big discounts on your favourite styles. Limited stock — don't miss out.
          </p>
          <Link to="/sale">
            <button className="hero-btn hero-btn-red">Shop Sale</button>
          </Link>
        </div>
      </section>

      {/* ── PROMO TICKER ── */}
      <div className="promo-strip">
        <div className="promo-ticker">
          {PROMO_ITEMS.map((item, i) => (
            <div className="promo-item" key={i}>
              {item}
              <div className="promo-sep" />
            </div>
          ))}
        </div>
      </div>

      {/* ── QUICK CATEGORIES ── */}
      <div className="quick-cats">
        {CATS.map(c => (
          <Link to={c.to} className="quick-cat" key={c.label}>
            <div className="quick-cat-img">{c.emoji}</div>
            <div className="quick-cat-label">{c.label}</div>
          </Link>
        ))}
      </div>

      {/* ── EDITORIAL GRID ── */}
      <div className="section" ref={r1}>
        <div className="sec-head reveal" style={{ transitionDelay: "0s" }}>
          <div className="sec-title">Shop by <span className="red">Category</span></div>
          <button className="sec-link">View all →</button>
        </div>
        <div className="editorial-grid reveal" style={{ transitionDelay: "0.1s" }}>
          {[
            { tag: "Women's Fashion", title: "Spring\nCollection", btn: "Shop Women", emoji: "👗", wide: true, to: "/women" },
            { tag: "Men's Style", title: "Smart\nCasual", btn: "Shop Men", emoji: "👔", wide: false, to: "/men" },
            { tag: "Kids & Baby", title: "Fun\nFits", btn: "Shop Kids", emoji: "🧒", wide: false, to: "/kids" },
          ].map((card, i) => (
            <Link to={card.to} className={`editorial-card${card.wide ? " wide" : ""}`} key={i}>
              <div className="editorial-bg">{card.emoji}</div>
              <div className="editorial-overlay" />
              <div className="editorial-info">
                <div className="editorial-tag">{card.tag}</div>
                <div className="editorial-title">{card.title.split("\n").map((l, j) => <span key={j}>{l}<br /></span>)}</div>
                <button className="editorial-btn">{card.btn}</button>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <div className="section-dark">
        <div className="section-inner">
          <div className="sec-head reveal" ref={r2}>
            <div className="sec-title">Featured <span className="red">Picks</span></div>
            <button className="sec-link">View all →</button>
          </div>

          <div className="prod-tabs">
            {["all", "new", "popular", "sale"].map(t => (
              <button key={t} className={`tab-btn${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>
                {t === "all" ? "All" : t === "new" ? "New In" : t === "popular" ? "Popular" : "Sale"}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {productsLoading ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>Loading products...</div>
            ) : filtered.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>No products found</div>
            ) : (
              filtered.map(p => (
                <ProdCard key={p._id} product={p} onAdd={addToCart} wished={wished.has(p._id)} onWish={toggleWish} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── SALE BANNER ── */}
      <div className="sale-banner">
        <div className="sale-banner-inner">
          <div className="sale-left">
            <div className="sale-badge">⚡ Flash Sale</div>
            <div className="sale-title">Up To<br />70% Off.</div>
            <p className="sale-sub">
              Hundreds of styles discounted. Your wardrobe upgrade is waiting — but hurry, these deals won't last.
            </p>
            <Link to="/sale">
              <button className="sale-cta">Shop Sale Now</button>
            </Link>
          </div>
          <div className="sale-countdown">
            <div className="cd-unit">
              <span className="cd-num">{pad(h)}</span>
              <div className="cd-label">Hours</div>
            </div>
            <div className="cd-sep">:</div>
            <div className="cd-unit">
              <span className="cd-num">{pad(m)}</span>
              <div className="cd-label">Mins</div>
            </div>
            <div className="cd-sep">:</div>
            <div className="cd-unit">
              <span className="cd-num">{pad(s)}</span>
              <div className="cd-label">Secs</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div className="section" ref={r3}>
        <div className="sec-head reveal">
          <div className="sec-title">What Our <span className="red">Members</span> Say</div>
        </div>
        <div className="testi-grid reveal" style={{ transitionDelay: "0.1s" }}>
          {TESTIMONIALS.map((t, i) => (
            <div className="testi-card" key={i}>
              <div className="testi-stars">
                {[1, 2, 3, 4, 5].map(s => <span key={s} className={s <= t.rating ? "star-fill" : "star-empty"}>★</span>)}
              </div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NewsletterSection />
      <Footer />

      <CartDrawer 
        cart={cart} 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        onRemove={removeFromCart} 
        onClear={() => setCart([])} 
      />
    </div>
  );
}
