import { useState, useEffect, useRef } from "react";
import "./LandingPage.css";

/* ── DATA ── */
const PRODUCTS = [
  { id:1, brand:"QUITEX", name:"Slim Fit Oxford Shirt", cat:"Men", price:"₹1,299", old:"₹1,799", emoji:"👔", badge:"sale", rating:4, tab:"sale", colors:["#ffffff","#87CEEB","#000000"] },
  { id:2, brand:"QUITEX", name:"Wide-Leg Trousers", cat:"Women", price:"₹2,499", old:null, emoji:"👖", badge:"new", rating:5, tab:"new", colors:["#000000","#8B7355","#C0C0C0"] },
  { id:3, brand:"QUITEX", name:"Floral Maxi Dress", cat:"Women", price:"₹3,299", old:"₹4,599", emoji:"👗", badge:"best", rating:5, tab:"popular", colors:["#FFB6C1","#FFD700","#98FB98"] },
  { id:4, brand:"QUITEX", name:"Relaxed Fit Hoodie", cat:"Men", price:"₹1,999", old:null, emoji:"🧥", badge:null, rating:4, tab:"popular", colors:["#A9A9A9","#000000","#8B4513"] },
  { id:5, brand:"QUITEX", name:"Ribbed Crop Top", cat:"Women", price:"₹799", old:"₹1,099", emoji:"👚", badge:"sale", rating:4, tab:"sale", colors:["#000000","#ffffff","#C0C0C0"] },
  { id:6, brand:"QUITEX", name:"Cargo Joggers", cat:"Men", price:"₹2,199", old:null, emoji:"🩳", badge:"new", rating:5, tab:"new", colors:["#556B2F","#000000","#8B7355"] },
  { id:7, brand:"QUITEX", name:"Linen Blazer", cat:"Women", price:"₹4,999", old:"₹6,299", emoji:"🥼", badge:"best", rating:5, tab:"popular", colors:["#F5F5DC","#000000","#C0C0C0"] },
  { id:8, brand:"QUITEX", name:"Oversized Denim Jacket", cat:"Unisex", price:"₹3,799", old:null, emoji:"🧤", badge:null, rating:4, tab:"new", colors:["#4169E1","#000080","#87CEEB"] },
];

const CATS = [
  { label:"Women", emoji:"👗" }, { label:"Men", emoji:"👔" }, { label:"Kids", emoji:"🎒" },
  { label:"Sport", emoji:"🏃" }, { label:"Home", emoji:"🏠" }, { label:"Sale", emoji:"🏷️" },
  { label:"Trend", emoji:"✨" }, { label:"Basics", emoji:"🧢" },
];

const TESTIMONIALS = [
  { text:"Love the quality and fit! Ordered three shirts and they all arrived beautifully packaged. Will definitely be ordering again soon.", name:"Priya R.", role:"Mumbai", rating:5, avatar:"👩" },
  { text:"Best online fashion experience I've had in India. The sale prices are unreal and delivery was faster than expected!", name:"Rahul M.", role:"Bengaluru", rating:5, avatar:"👨" },
  { text:"The wide-leg trousers are exactly as shown — perfect fall and great material. QUITEX never disappoints with their basics.", name:"Sneha K.", role:"Chennai", rating:5, avatar:"👩‍💼" },
];

const PROMO_ITEMS = [
  "Free Shipping Above ₹1,999", "New Arrivals Every Week", "Up to 70% Off in Sale",
  "Easy 30-Day Returns", "Exclusive Member Discounts", "Click & Collect Available",
  "Free Shipping Above ₹1,999", "New Arrivals Every Week", "Up to 70% Off in Sale",
  "Easy 30-Day Returns", "Exclusive Member Discounts", "Click & Collect Available",
];

function useCountdown() {
  const end = useRef(Date.now() + (7*3600 + 42*60 + 33)*1000);
  const [t, setT] = useState({ h:7, m:42, s:33 });
  useEffect(() => {
    const id = setInterval(() => {
      const d = Math.max(0, Math.floor((end.current - Date.now()) / 1000));
      setT({ h: Math.floor(d/3600), m: Math.floor((d%3600)/60), s: d%60 });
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

function ProdCard({ p, onAdd, wished, onWish }) {
  const [adding, setAdding] = useState(false);
  const handleAdd = async () => {
    setAdding(true);
    await new Promise(r => setTimeout(r, 500));
    onAdd(p); setAdding(false);
  };
  return (
    <div className="prod-card">
      <div className="prod-img">
        {p.emoji}
        {p.badge && <span className={`prod-badge badge-${p.badge}`}>
          {p.badge === "sale" ? "SALE" : p.badge === "new" ? "NEW" : "BESTSELLER"}
        </span>}
        <div className="prod-quick-actions">
          <button className={`prod-atc-quick${adding ? " adding" : ""}`} onClick={handleAdd}>
            {adding ? "Added ✓" : "Add to Bag"}
          </button>
          <button className={`prod-wish-btn${wished ? " wished" : ""}`} onClick={() => onWish(p.id)}>
            {wished ? "♥" : "♡"}
          </button>
        </div>
      </div>
      <div className="prod-info">
        <div className="prod-brand">{p.brand}</div>
        <div className="prod-name">{p.name}</div>
        <div className="prod-colors">
          {p.colors.map((c,i) => <div key={i} className="color-dot" style={{ background: c }} />)}
        </div>
        <div className="prod-stars">
          {[1,2,3,4,5].map(s => (
            <span key={s} className={s <= p.rating ? "star-fill" : "star-empty"}>★</span>
          ))}
        </div>
        <div className="prod-pricing">
          <span className={`prod-price${p.old ? " sale" : ""}`}>{p.price}</span>
          {p.old && <span className="prod-old-price">{p.old}</span>}
        </div>
      </div>
    </div>
  );
}

export default function LandingPage({ user }) {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wished, setWished] = useState(new Set());
  const [tab, setTab] = useState("all");
  const [nlEmail, setNlEmail] = useState("");
  const [nlOk, setNlOk] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { h, m, s } = useCountdown();

  const r1 = useReveal(0), r2 = useReveal(50), r3 = useReveal(0), r4 = useReveal(0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const addToCart = p => setCart(c => c.find(i => i.id === p.id) ? c : [...c, p]);
  const removeFromCart = id => setCart(c => c.filter(i => i.id !== id));
  const toggleWish = id => setWished(w => { const n = new Set(w); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const filtered = tab === "all" ? PRODUCTS : PRODUCTS.filter(p => p.tab === tab);
  const total = cart.reduce((s, p) => s + parseInt(p.price.replace(/[₹,]/g, ""), 10), 0);

  return (
    <div className="landing">
      {/* ── TOPBAR ── */}
      <div className="topbar">
        🚚 <strong>Free shipping</strong> on orders above ₹1,999 &nbsp;|&nbsp; New arrivals every week
      </div>

      {/* ── NAV ── */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="nav-logo">H&amp;M</div>
          <ul className="nav-links">
            {["Women","Men","Kids","Sport","Home"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
            <li><a href="#" className="sale">Sale</a></li>
            <li><a href="#">Sustainability</a></li>
          </ul>

          <div className="nav-search">
            <svg width="14" height="14" fill="none" stroke="#737373" strokeWidth="1.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input placeholder="Search products…" />
          </div>

          <div className="nav-actions">
            <button className="nav-icon-btn" title="Account">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
            <button className="nav-icon-btn" title="Wishlist">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <button className="nav-icon-btn" title="Shopping Bag" onClick={() => setCartOpen(true)}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </button>
          </div>
        </div>
      </nav>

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
          <button className="hero-btn hero-btn-white">Shop Women</button>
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
          <button className="hero-btn hero-btn-red">Shop Sale</button>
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
          <div className="quick-cat" key={c.label}>
            <div className="quick-cat-img">{c.emoji}</div>
            <div className="quick-cat-label">{c.label}</div>
          </div>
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
            { tag:"Women's Fashion", title:"Spring\nCollection", btn:"Shop Women", emoji:"👗", wide:true },
            { tag:"Men's Style", title:"Smart\nCasual", btn:"Shop Men", emoji:"👔", wide:false },
            { tag:"Kids & Baby", title:"Fun\nFits", btn:"Shop Kids", emoji:"🧒", wide:false },
          ].map((card, i) => (
            <div className={`editorial-card${card.wide ? " wide" : ""}`} key={i}>
              <div className="editorial-bg">{card.emoji}</div>
              <div className="editorial-overlay" />
              <div className="editorial-info">
                <div className="editorial-tag">{card.tag}</div>
                <div className="editorial-title">{card.title.split("\n").map((l,j) => <span key={j}>{l}<br/></span>)}</div>
                <button className="editorial-btn">{card.btn}</button>
              </div>
            </div>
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
            {["all","new","popular","sale"].map(t => (
              <button key={t} className={`tab-btn${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>
                {t === "all" ? "All" : t === "new" ? "New In" : t === "popular" ? "Popular" : "Sale"}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filtered.map(p => (
              <ProdCard key={p.id} p={p} onAdd={addToCart} wished={wished.has(p.id)} onWish={toggleWish} />
            ))}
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
            <button className="sale-cta">Shop Sale Now</button>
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
                {[1,2,3,4,5].map(s => <span key={s} className={s <= t.rating ? "star-fill" : "star-empty"}>★</span>)}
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

      {/* ── NEWSLETTER ── */}
      <div className="newsletter" ref={r4}>
        <div className="newsletter-inner">
          <div className="nl-title reveal">Join <span className="red">H&amp;M</span><br />Members</div>
          <p className="nl-sub reveal" style={{ transitionDelay: "0.1s" }}>
            Get 10% off your first order + exclusive deals, style news, and early access to sales.
          </p>
          {!nlOk ? (
            <form className="nl-form reveal" style={{ transitionDelay: "0.15s" }}
              onSubmit={e => { e.preventDefault(); if (nlEmail) setNlOk(true); }}>
              <input className="nl-input" type="email" placeholder="Enter your email address"
                value={nlEmail} onChange={e => setNlEmail(e.target.value)} required />
              <button className="nl-btn" type="submit">Join</button>
            </form>
          ) : (
            <div className="nl-ok">
              <strong>You're in!</strong> Your 10% discount code is on its way.
            </div>
          )}
          <p className="nl-note">By subscribing, you agree to receive marketing emails. Unsubscribe anytime.</p>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-hm">H&amp;M</div>
              <p className="footer-tagline">
                Fashion and quality at the best price, inspired by the world and sustainable by design.
              </p>
              <div className="footer-socials">
                {["𝕏", "f", "in", "▶"].map((icon, i) => (
                  <button className="footer-social" key={i} onClick={() => {}}>{icon}</button>
                ))}
              </div>
            </div>
            {[
              { title:"Shop", links:["Women","Men","Kids","Sport","Home","Sale","Gift Cards"] },
              { title:"Help", links:["Customer Service","Track My Order","Returns","Stores","Sustainability"] },
              { title:"Company", links:["About QUITEX","Careers","Press","Investor Relations","QUITEX Foundation"] },
              { title:"Legal", links:["Terms & Conditions","Privacy Policy","Cookie Policy","Accessibility"] },
            ].map(col => (
              <div className="footer-col" key={col.title}>
                <h4>{col.title}</h4>
                <ul>{col.links.map(l => <li key={l}><button className="footer-link" onClick={() => {}}>{l}</button></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">© 2025 QUITEX. All rights reserved.</p>
            <div className="footer-payments">
              {["VISA","MC","UPI","COD","EMI"].map(p => (
                <div className="payment-badge" key={p}>{p}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ── CART DRAWER ── */}
      <div className={`cart-overlay${cartOpen ? " open" : ""}`} onClick={() => setCartOpen(false)} />
      <div className={`cart-drawer${cartOpen ? " open" : ""}`}>
        <div className="cart-head">
          <div className="cart-title">Shopping Bag ({cart.length})</div>
          <button className="cart-close-btn" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍️</div>
              <strong>Your bag is empty</strong>
              <span>Add items to get started</span>
            </div>
          ) : cart.map(item => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-img">{item.emoji}</div>
              <div className="cart-item-info">
                <div className="cart-item-brand">{item.brand}</div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">{item.price}</div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-foot">
            <div className="cart-total">
              <span className="cart-total-lbl">Total</span>
              <span className="cart-total-val">₹{total.toLocaleString("en-IN")}</span>
            </div>
            <button className="checkout-btn">Continue to Checkout</button>
            <button className="cart-continue" onClick={() => setCartOpen(false)}>Continue Shopping</button>
          </div>
        )}
      </div>
    </div>
  );
}