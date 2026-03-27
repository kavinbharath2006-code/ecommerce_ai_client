import { useState } from "react";
import "./SignupPage.css";

const EyeIcon = ({ open }) => open ? (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>
  </svg>
) : (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);

function pwdStrength(pwd) {
  if (!pwd) return 0;
  let s = 0;
  if (pwd.length >= 8) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[0-9]/.test(pwd)) s++;
  if (/[^A-Za-z0-9]/.test(pwd)) s++;
  return s;
}

export default function SignupPage({ onSignup, onGoLogin }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
  const strength = pwdStrength(form.password);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email address";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Please enter a valid 10-digit number";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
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
      const result = await onSignup(form);
      if (result.success) {
        setSuccess(true);
        setTimeout(() => onGoLogin && onGoLogin(), 1400);
      } else {
        setApiError(result.error || "Signup failed. Please try again.");
      }
    } catch (err) {
      setApiError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-root">
      {/* ── LEFT PANEL ── */}
      <div className="signup-left">
        <div className="left-img-bg" />
        <div className="left-promo-tag">New Season Arrivals</div>
        <div className="left-content">
          <h1 className="left-main-heading">
            Fashion<br />For <span className="accent">Every</span><br />Story.
          </h1>
          <p className="left-body-text">
            Join QUITEX Members and unlock exclusive discounts, early access to launches, and personalized style recommendations just for you.
          </p>
          <div className="left-perks">
            {[
              "Free shipping on orders above ₹1,999",
              "Early access to sales & new arrivals",
              "Member-only discounts up to 20%",
              "Easy 30-day returns & exchanges",
            ].map(p => (
              <div className="left-perk" key={p}>
                <div className="perk-dot" /> {p}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT FORM ── */}
      <div className="signup-right">
        {success && (
          <div className="hm-success">
            <div className="success-check">✓</div>
            <div className="success-h">Account Created!</div>
            <p className="success-p">Redirecting you to sign in…</p>
          </div>
        )}

        <div className="hm-logo-badge">QUITEX</div>
        <h2 className="form-heading">Create Account</h2>
        <p className="form-subtext">
          Already a member?{" "}
          <a onClick={e => { e.preventDefault(); onGoLogin && onGoLogin(); }}>Sign in</a>
        </p>

        {apiError && <div className="hm-field-error" style={{ marginBottom: '12px', textAlign: 'center' }}>{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field-row-2">
            <div className="hm-field">
              <label className="hm-label">Full Name *</label>
              <div className="hm-input-wrap">
                <input className={`hm-input${errors.name ? " error" : ""}`}
                  placeholder="Jane Doe" value={form.name} onChange={set("name")} />
              </div>
              {errors.name && <div className="hm-field-error">{errors.name}</div>}
            </div>
            <div className="hm-field">
              <label className="hm-label">Phone *</label>
              <div className="hm-input-wrap">
                <input className={`hm-input${errors.phone ? " error" : ""}`}
                  placeholder="9876543210" value={form.phone} onChange={set("phone")} type="tel" />
              </div>
              {errors.phone && <div className="hm-field-error">{errors.phone}</div>}
            </div>
          </div>

          <div className="hm-field">
            <label className="hm-label">Email Address *</label>
            <div className="hm-input-wrap">
              <input className={`hm-input${errors.email ? " error" : ""}`}
                placeholder="jane@example.com" value={form.email} onChange={set("email")} type="email" />
            </div>
            {errors.email && <div className="hm-field-error">{errors.email}</div>}
          </div>

          <div className="hm-field">
            <label className="hm-label">Password *</label>
            <div className="hm-input-wrap">
              <input className={`hm-input${errors.password ? " error" : ""}`}
                placeholder="Min. 8 characters" value={form.password} onChange={set("password")}
                type={showPwd ? "text" : "password"} />
              <button type="button" className="input-icon" onClick={() => setShowPwd(v => !v)}>
                <EyeIcon open={showPwd} />
              </button>
            </div>
            {form.password && (
              <div className="pwd-strength">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`pwd-seg${strength >= i ? ` s${strength}` : ""}`} />
                ))}
              </div>
            )}
            {errors.password && <div className="hm-field-error">{errors.password}</div>}
          </div>

          <div className="hm-field">
            <label className="hm-label">Confirm Password *</label>
            <div className="hm-input-wrap">
              <input className={`hm-input${errors.confirm ? " error" : ""}`}
                placeholder="Repeat password" value={form.confirm} onChange={set("confirm")}
                type={showConfirm ? "text" : "password"} />
              <button type="button" className="input-icon" onClick={() => setShowConfirm(v => !v)}>
                <EyeIcon open={showConfirm} />
              </button>
            </div>
            {errors.confirm && <div className="hm-field-error">{errors.confirm}</div>}
          </div>

          <button className="hm-submit" type="submit" disabled={loading}>
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <div className="divider-or">or</div>

        <button className="google-signin">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <p className="terms-note">
          By creating an account, you agree to our{" "}
          <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}