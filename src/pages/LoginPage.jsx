import { useState } from "react";
import "./LoginPage.css";

const EyeIcon = ({ open }) => open ? (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>
  </svg>
) : (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);

export default function LoginPage({ prefillEmail, onLogin, onGoSignup }) {
  const [form, setForm] = useState({ email: prefillEmail || "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email address";
    if (!form.password) e.password = "Please enter your password";
    return e;
  };

  const set = (k) => (e) => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    setErrors(er => ({ ...er, [k]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    
    try {
      const result = await onLogin(form);
      if (result.success) {
        setSuccess(true);
      } else {
        setApiError(result.error || "Login failed. Please try again.");
      }
    } catch (err) {
      setApiError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      {/* ── LEFT INFO ── */}
      <div className="login-left">
        <div className="login-left-inner">
          <div className="login-brand">H&amp;M</div>
          <h2 className="login-left-title">
            Welcome<br />Back to<br /><span className="red">H&amp;M.</span>
          </h2>
          <p className="login-left-desc">
            Sign in to access your wishlist, track your orders, and enjoy exclusive member benefits.
          </p>
          <div className="login-benefits">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders above ₹1,999" },
              { icon: "↩", title: "Easy Returns", desc: "30-day hassle-free returns" },
              { icon: "🏷️", title: "Member Deals", desc: "Exclusive discounts up to 20%" },
              { icon: "⚡", title: "Early Access", desc: "Shop new arrivals before anyone else" },
            ].map(b => (
              <div className="login-benefit" key={b.title}>
                <div className="benefit-icon">{b.icon}</div>
                <div className="benefit-text">
                  <strong>{b.title}</strong>
                  <span>{b.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="login-right">
        {success && (
          <div className="login-success">
            <div className="login-success-icon">✓</div>
            <div className="login-success-title">Welcome back!</div>
            <p className="login-success-msg">Taking you to the store…</p>
          </div>
        )}

        <div className="login-right-logo">H&amp;M</div>
        <h2 className="login-heading">Sign In</h2>
        <p className="login-subheading">
          New to H&amp;M?{" "}
          <a onClick={e => { e.preventDefault(); onGoSignup && onGoSignup(); }}>Create account</a>
        </p>

        {apiError && <div className="login-err" style={{ marginBottom: '16px', textAlign: 'center' }}>{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label className="login-label">Email Address</label>
            <div className="login-input-wrap">
              <input className={`login-input${errors.email ? " error" : ""}`}
                type="email" placeholder="jane@example.com"
                value={form.email} onChange={set("email")} autoComplete="email" />
            </div>
            {errors.email && <div className="login-err">{errors.email}</div>}
          </div>

          <div className="login-field">
            <label className="login-label">
              Password
              <a href="#">Forgot password?</a>
            </label>
            <div className="login-input-wrap">
              <input className={`login-input${errors.password ? " error" : ""}`}
                type={showPwd ? "text" : "password"} placeholder="Your password"
                value={form.password} onChange={set("password")} autoComplete="current-password" />
              <button type="button" className="login-eye" onClick={() => setShowPwd(v => !v)}>
                <EyeIcon open={showPwd} />
              </button>
            </div>
            {errors.password && <div className="login-err">{errors.password}</div>}
          </div>

          <div className="login-options">
            <div className="remember-wrap" onClick={() => setRemember(v => !v)}>
              <div className={`hm-checkbox${remember ? " checked" : ""}`} />
              <span className="remember-text">Keep me signed in</span>
            </div>
          </div>

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="login-or">or continue with</div>

        <div className="login-social-row">
          <button className="login-social-btn">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button className="login-social-btn">
            <svg width="16" height="16" fill="#1877F2" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}