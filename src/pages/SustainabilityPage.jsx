import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './SustainabilityPage.css';

export default function SustainabilityPage({ user, onLogout }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="sustainability-page">
      <Navbar
        user={user}
        onLogout={onLogout}
        cartCount={0}
        onCartOpen={() => {}}
        scrolled={scrolled}
      />

      {/* Hero Section */}
      <section className="sust-hero">
        <div className="sust-hero__inner">
          <h1 className="sust-hero__title">Sustainability</h1>
          <p className="sust-hero__subtitle">Fashion with a conscience. Our commitment to a better tomorrow.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="sust-section">
        <div className="sust-section__inner">
          <span className="sust-label">Our Mission</span>
          <h2 className="sust-heading">Redefining Fashion Responsibly</h2>
          <p className="sust-text">At QUITEX, we believe that great style should never come at the expense of our planet. We're committed to creating fashion that looks good, feels good, and does good. Every decision we make — from sourcing materials to packaging your order — is guided by our dedication to environmental and social responsibility.</p>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="sust-section sust-section--dark">
        <div className="sust-section__inner">
          <span className="sust-label">Our Pillars</span>
          <h2 className="sust-heading">Building a Sustainable Future</h2>
          <div className="sust-pillars">
            <div className="sust-pillar">
              <span className="sust-pillar__icon">🌿</span>
              <h3 className="sust-pillar__title">Eco-Friendly Materials</h3>
              <p className="sust-pillar__text">We use organic cotton, recycled polyester, and sustainably sourced fabrics. By 2027, 100% of our materials will come from sustainable sources.</p>
            </div>
            <div className="sust-pillar">
              <span className="sust-pillar__icon">🤝</span>
              <h3 className="sust-pillar__title">Ethical Manufacturing</h3>
              <p className="sust-pillar__text">Every QUITEX garment is made in factories that meet our strict standards for fair wages, safe working conditions, and workers' rights.</p>
            </div>
            <div className="sust-pillar">
              <span className="sust-pillar__icon">♻️</span>
              <h3 className="sust-pillar__title">Circular Fashion</h3>
              <p className="sust-pillar__text">Our take-back program gives your old QUITEX pieces new life. We repair, recycle, and repurpose — keeping clothes out of landfills.</p>
            </div>
            <div className="sust-pillar">
              <span className="sust-pillar__icon">📦</span>
              <h3 className="sust-pillar__title">Sustainable Packaging</h3>
              <p className="sust-pillar__text">All our packaging is 100% recyclable and made from post-consumer materials. We've eliminated single-use plastics from our supply chain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="sust-section">
        <div className="sust-section__inner">
          <span className="sust-label">Our Goals</span>
          <h2 className="sust-heading">Targets for 2030</h2>
          <div className="sust-goals">
            <div className="sust-goal">
              <span className="sust-goal__number">100%</span>
              <span className="sust-goal__label">Sustainable Materials</span>
              <div className="sust-goal__bar"><div className="sust-goal__fill" style={{ width: '72%' }}></div></div>
              <span className="sust-goal__progress">72% achieved</span>
            </div>
            <div className="sust-goal">
              <span className="sust-goal__number">50%</span>
              <span className="sust-goal__label">Carbon Reduction</span>
              <div className="sust-goal__bar"><div className="sust-goal__fill" style={{ width: '61%' }}></div></div>
              <span className="sust-goal__progress">61% achieved</span>
            </div>
            <div className="sust-goal">
              <span className="sust-goal__number">0</span>
              <span className="sust-goal__label">Waste to Landfill</span>
              <div className="sust-goal__bar"><div className="sust-goal__fill" style={{ width: '45%' }}></div></div>
              <span className="sust-goal__progress">45% achieved</span>
            </div>
            <div className="sust-goal">
              <span className="sust-goal__number">100%</span>
              <span className="sust-goal__label">Fair Trade Certified</span>
              <div className="sust-goal__bar"><div className="sust-goal__fill" style={{ width: '88%' }}></div></div>
              <span className="sust-goal__progress">88% achieved</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="sust-section sust-section--cta">
        <div className="sust-section__inner" style={{ textAlign: 'center' }}>
          <h2 className="sust-heading">Join the Movement</h2>
          <p className="sust-text">Every purchase you make supports our mission. Together, we can make fashion a force for good.</p>
          <Link to="/" className="sust-cta-btn">Shop Sustainable</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
