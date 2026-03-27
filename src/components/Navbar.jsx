import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, onLogout, cartCount, onCartOpen, scrolled }) {
  return (
    <>
      {/* ── TOPBAR ── */}
      <div className="topbar">
        🚚 <strong>Free shipping</strong> on orders above ₹1,999 &nbsp;|&nbsp; New arrivals every week
      </div>

      {/* ── NAV ── */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-logo">H&amp;M</Link>
          <ul className="nav-links">
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/kids">Kids</Link></li>
            <li><Link to="/sports">Sport</Link></li>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/sale" className="sale">Sale</Link></li>
            <li><Link to="/sustainability">Sustainability</Link></li>
          </ul>

          <div className="nav-search">
            <svg width="14" height="14" fill="none" stroke="#737373" strokeWidth="1.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input placeholder="Search products…" />
          </div>

          <div className="nav-actions">
            {user && (
              <span style={{ marginRight: '8px', fontSize: '14px', color: '#333' }}>
                Hi, {user.name?.split(' ')[0]}
              </span>
            )}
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
            <button className="nav-icon-btn" title="Shopping Bag" onClick={onCartOpen}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            {user && (
              <button className="nav-icon-btn" title="Logout" onClick={onLogout}>
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
