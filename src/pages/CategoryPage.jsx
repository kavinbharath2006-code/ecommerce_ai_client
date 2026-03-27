import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import ProdCard from '../components/ProdCard';
import api from '../api';
import './CategoryPage.css';

const getCategorySubtitle = (category) => {
  switch (category) {
    case 'men':
      return "Refined essentials for the modern man";
    case 'women':
      return "Elegance meets everyday comfort";
    case 'kids':
      return "Fun, durable styles for little adventurers";
    case 'sport':
      return "Performance wear that moves with you";
    case 'sale':
      return "Limited time offers — up to 50% off";
    default:
      return "Discover our curated collection";
  }
};

const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
};

export default function CategoryPage({ category, categoryLabel, user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wished, setWished] = useState(new Set());
  const [scrolled, setScrolled] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  // Scroll listener for navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = category === 'sale' ? 'badge=sale' : `category=${category}`;
        const res = await api.getProducts(params);
        if (res.success) {
          setProducts(res.data.products || []);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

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

  const addToCart = async (productId) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    try {
      const res = await api.addToCart({ productId, quantity: 1 });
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

  const clearCart = async () => {
    try {
      const res = await api.clearCart();
      if (res.success) {
        setCart([]);
      }
    } catch (err) {
      console.error('Failed to clear cart:', err);
    }
  };

  const sortedProducts = sortProducts(products, sortBy);

  return (
    <div className="category-page">
      <Navbar
        user={user}
        onLogout={onLogout}
        cartCount={cart.length}
        onCartOpen={() => setCartOpen(true)}
        scrolled={scrolled}
      />

      {/* Category Hero Banner */}
      <section className={`cat-hero cat-hero--${category}`}>
        <div className="cat-hero__inner">
          <nav className="cat-breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>{categoryLabel}</span>
          </nav>
          <h1 className="cat-hero__title">{categoryLabel}</h1>
          <p className="cat-hero__subtitle">{getCategorySubtitle(category)}</p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="cat-toolbar">
        <span className="cat-count">{products.length} products</span>
        <select
          className="cat-sort"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="cat-grid">
        {loading ? (
          <div className="cat-loading">Loading products...</div>
        ) : sortedProducts.length === 0 ? (
          <div className="cat-empty">No products found in this category.</div>
        ) : (
          sortedProducts.map(p => (
            <ProdCard
              key={p._id}
              product={p}
              onAdd={() => addToCart(p._id)}
              wished={wished.has(p._id)}
              onWish={() => toggleWish(p._id)}
            />
          ))
        )}
      </div>

      <Footer />

      <CartDrawer
        cart={cart}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
    </div>
  );
}
