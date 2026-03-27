import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const shopLinks = [
    { label: "Women", to: "/women" },
    { label: "Men", to: "/men" },
    { label: "Kids", to: "/kids" },
    { label: "Sport", to: "/sports" },
    { label: "Home", to: "/" },
    { label: "Sale", to: "/sale" },
    { label: "Gift Cards", to: "#" },
  ];

  const helpLinks = ["Customer Service", "Track My Order", "Returns", "Stores", "Sustainability"];
  const companyLinks = ["About QUITEX", "Careers", "Press", "Investor Relations", "QUITEX Foundation"];
  const legalLinks = ["Terms & Conditions", "Privacy Policy", "Cookie Policy", "Accessibility"];

  return (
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
          
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              {shopLinks.map(l => (
                <li key={l.label}>
                  {l.to.startsWith('/') ? (
                    <Link to={l.to} className="footer-link-router">{l.label}</Link>
                  ) : (
                    <button className="footer-link" onClick={() => {}}>{l.label}</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              {helpLinks.map(l => (
                <li key={l}><button className="footer-link" onClick={() => {}}>{l}</button></li>
              ))}
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {companyLinks.map(l => (
                <li key={l}><button className="footer-link" onClick={() => {}}>{l}</button></li>
              ))}
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              {legalLinks.map(l => (
                <li key={l}><button className="footer-link" onClick={() => {}}>{l}</button></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copy">© 2025 QUITEX. All rights reserved.</p>
          <div className="footer-payments">
            {["VISA", "MC", "UPI", "COD", "EMI"].map(p => (
              <div className="payment-badge" key={p}>{p}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
