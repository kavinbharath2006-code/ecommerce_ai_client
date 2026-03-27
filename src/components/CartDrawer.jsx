import "./CartDrawer.css";

export default function CartDrawer({ cart, isOpen, onClose, onRemove, onClear }) {
  const total = cart.reduce((s, item) => s + (item.price * (item.quantity || 1)), 0);

  return (
    <>
      <div className={`cart-overlay${isOpen ? " open" : ""}`} onClick={onClose} />
      <div className={`cart-drawer${isOpen ? " open" : ""}`}>
        <div className="cart-head">
          <div className="cart-title">Shopping Bag ({cart.length})</div>
          <button className="cart-close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍️</div>
              <strong>Your bag is empty</strong>
              <span>Add items to get started</span>
            </div>
          ) : cart.map(item => (
            <div className="cart-item" key={item._id}>
              <div className="cart-item-img">{item.emoji}</div>
              <div className="cart-item-info">
                <div className="cart-item-brand">{item.brand}</div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">₹{item.price?.toLocaleString?.('en-IN') || item.price} {item.quantity > 1 && `(Qty: ${item.quantity})`}</div>
                <button className="cart-item-remove" onClick={() => onRemove(item._id)}>Remove</button>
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
            <button className="cart-continue" onClick={onClose}>Continue Shopping</button>
          </div>
        )}
      </div>
    </>
  );
}
