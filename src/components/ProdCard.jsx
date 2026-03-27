import { useState } from "react";
import "./ProdCard.css";

export default function ProdCard({ product, onAdd, wished, onWish }) {
  const [adding, setAdding] = useState(false);
  
  const handleAdd = async () => {
    setAdding(true);
    await onAdd(product);
    setAdding(false);
  };

  const p = product;
  
  return (
    <div className="prod-card">
      <div className="prod-img">
        {p.emoji || '👕'}
        {p.badge && <span className={`prod-badge badge-${p.badge}`}>
          {p.badge === "sale" ? "SALE" : p.badge === "new" ? "NEW" : "BESTSELLER"}
        </span>}
        <div className="prod-quick-actions">
          <button className={`prod-atc-quick${adding ? " adding" : ""}`} onClick={handleAdd}>
            {adding ? "Added ✓" : "Add to Bag"}
          </button>
          <button className={`prod-wish-btn${wished ? " wished" : ""}`} onClick={() => onWish(p._id)}>
            {wished ? "♥" : "♡"}
          </button>
        </div>
      </div>
      <div className="prod-info">
        <div className="prod-brand">{p.brand || 'QUITEX'}</div>
        <div className="prod-name">{p.name}</div>
        <div className="prod-colors">
          {(p.colors || ['#ccc']).map((c,i) => <div key={i} className="color-dot" style={{ background: c }} />)}
        </div>
        <div className="prod-stars">
          {[1,2,3,4,5].map(s => (
            <span key={s} className={s <= (p.rating || 4) ? "star-fill" : "star-empty"}>★</span>
          ))}
        </div>
        <div className="prod-pricing">
          <span className={`prod-price${p.oldPrice ? " sale" : ""}`}>₹{p.price?.toLocaleString?.('en-IN') || p.price}</span>
          {p.oldPrice && <span className="prod-old-price">₹{p.oldPrice?.toLocaleString?.('en-IN') || p.oldPrice}</span>}
        </div>
      </div>
    </div>
  );
}
