import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import SustainabilityPage from './pages/SustainabilityPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import api from "./api";

const ProtectedRoute = ({ user, loading, children }) => {
  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

function AppRoutes({ user, loading, setUser, signupEmail, setSignupEmail }) {
  const navigate = useNavigate();

  const handleSignup = async (data) => {
    try {
      const res = await api.signup({
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password
      });
      
      if (res.success) {
        setSignupEmail(data.email);
        return { success: true };
      } else {
        return { success: false, error: res.message || 'Signup failed' };
      }
    } catch (err) {
      console.error('Signup error:', err);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const handleLogin = async (data) => {
    try {
      const res = await api.login({
        email: data.email,
        password: data.password
      });
      
      if (res.success) {
        localStorage.setItem('token', res.data.token);
        setUser(res.data.user);
        navigate('/');
        return { success: true };
      } else {
        return { success: false, error: res.message || 'Invalid credentials' };
      }
    } catch (err) {
      console.error('Login error:', err);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/signup" element={
        user ? <Navigate to="/" replace /> : <SignupPage onSignup={handleSignup} onGoLogin={() => navigate('/login')} />
      } />
      <Route path="/login" element={
        user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} onGoSignup={() => navigate('/signup')} prefillEmail={signupEmail} />
      } />
      <Route path="/" element={
        <ProtectedRoute user={user} loading={loading}>
          <HomePage user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="/men" element={
        <ProtectedRoute user={user} loading={loading}>
          <CategoryPage category="men" categoryLabel="Men's Collection" user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="/women" element={
        <ProtectedRoute user={user} loading={loading}>
          <CategoryPage category="women" categoryLabel="Women's Collection" user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="/kids" element={
        <ProtectedRoute user={user} loading={loading}>
          <CategoryPage category="kids" categoryLabel="Kids' Collection" user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="/sports" element={
        <ProtectedRoute user={user} loading={loading}>
          <CategoryPage category="sport" categoryLabel="Sports & Active" user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="/sale" element={
        <ProtectedRoute user={user} loading={loading}>
          <CategoryPage category="sale" categoryLabel="Sale" user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="/sustainability" element={
        <ProtectedRoute user={user} loading={loading}>
          <SustainabilityPage user={user} onLogout={handleLogout} />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signupEmail, setSignupEmail] = useState("");

  // Check for existing token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.getMe();
          if (res.success) {
            setUser(res.data.user);
          } else {
            // Token invalid/expired
            localStorage.removeItem('token');
          }
        } catch (err) {
          console.error('Auth check failed:', err);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes 
        user={user} 
        loading={loading} 
        setUser={setUser}
        signupEmail={signupEmail}
        setSignupEmail={setSignupEmail}
      />
    </BrowserRouter>
  );
}
