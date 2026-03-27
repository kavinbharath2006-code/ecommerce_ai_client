import { useState } from "react";
import api from "../api";
import "./NewsletterSection.css";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      const res = await api.subscribe(email);
      if (res.success) {
        setSubscribed(true);
      } else {
        alert(res.message || 'Subscription failed');
      }
    } catch (err) {
      console.error('Newsletter subscription failed:', err);
      alert('Failed to subscribe. Please try again.');
    }
  };

  return (
    <div className="newsletter">
      <div className="newsletter-inner">
        <div className="nl-title">Join <span className="red">H&amp;M</span><br />Members</div>
        <p className="nl-sub">
          Get 10% off your first order + exclusive deals, style news, and early access to sales.
        </p>
        {!subscribed ? (
          <form className="nl-form" onSubmit={handleSubmit}>
            <input 
              className="nl-input" 
              type="email" 
              placeholder="Enter your email address"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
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
  );
}
