import { useState, FormEvent, ReactElement } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider, useCart } from './contexts/CartContext';
import AnnouncementBar from './components/AnnouncementBar';
import CheckoutForm from './components/CheckoutForm';
import Footer from './components/Footer';
import Home from './pages/Home';
import CustomerLogin from './pages/CustomerLogin';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import CartPage from './pages/CartPage';
import MyOrders from './pages/MyOrders';
import ProductDetails from './pages/ProductDetails';
import CategoryPage from './pages/CategoryPage';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import WhatsAppButton from './components/WhatsAppButton'; // WhatsApp Button Import එක

const AppRoutes = (): ReactElement => {
  const { user, isAdmin, logout } = useAuth();
  const { totalItems, clearCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const hideChrome = location.pathname.startsWith('/elvar-portal') || location.pathname.startsWith('/admin');

  const handleLogoClick = (): void => {
    navigate('/');
  };

  const handleAboutClick = (): void => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 250);
      return;
    }
    document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearSearch = (): void => {
    setSearchTerm('');
    if (location.pathname === '/' && location.search.includes('search=')) {
      navigate('/');
    }
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;
    navigate(`/?search=${encodeURIComponent(query)}`);
  };

  const NavBar = (): ReactElement => (
    <header className="fixed top-[32px] left-0 right-0 z-40 bg-elvar-bg/95 backdrop-blur-sm border-b border-elvar-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={handleLogoClick}
          className="font-display text-xl md:text-2xl font-light tracking-widest text-elvar-cream select-none cursor-pointer hover:text-elvar-gold transition-colors duration-300"
        >
          Élvar Clothing
        </button>

        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => navigate('/')}
            className={'font-body text-xs tracking-widest uppercase transition-colors ' +
              (location.pathname === '/' ? 'text-elvar-gold' : 'text-elvar-muted hover:text-elvar-cream')}
          >
            Collection
          </button>

          <button
            onClick={handleAboutClick}
            className="font-body text-xs tracking-widest uppercase text-elvar-muted hover:text-elvar-cream transition-colors"
          >
            About Us
          </button>

          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center gap-2 rounded-full border border-elvar-border bg-elvar-cream/[0.04] px-3 py-2 transition-all duration-300 focus-within:w-72 focus-within:border-elvar-gold/60 focus-within:bg-elvar-cream/[0.07] w-56"
          >
            <svg className="h-3.5 w-3.5 shrink-0 text-elvar-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="m21 21-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" />
            </svg>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent border-none outline-none font-body text-[0.65rem] tracking-[0.18em] text-elvar-cream placeholder:text-elvar-muted/60"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="text-elvar-muted hover:text-elvar-cream transition-colors"
              >
                ×
              </button>
            )}

            <button
              type="submit"
              aria-label="Submit search"
              className="font-body text-[0.55rem] tracking-[0.28em] uppercase text-elvar-gold hover:text-elvar-cream transition-colors"
            >
              Go
            </button>
          </form>

          {user && (
            <button
              onClick={() => navigate('/my-orders')}
              className={'font-body text-xs tracking-widest uppercase transition-colors ' +
                (location.pathname === '/my-orders' ? 'text-elvar-gold' : 'text-elvar-muted hover:text-elvar-cream')}
            >
              My Orders
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => navigate('/admin/dashboard')}
              className="font-body text-xs tracking-widest uppercase text-elvar-gold hover:text-elvar-gold-light transition-colors"
            >
              Admin
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-elvar-muted font-body text-xs hidden lg:block">{user.name}</span>
              <button
                onClick={() => { logout(); clearCart(); navigate('/'); }}
                className="font-body text-xs tracking-widest uppercase text-elvar-muted hover:text-elvar-cream transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/customer-login')}
              className="font-body text-xs tracking-widest uppercase text-elvar-muted hover:text-elvar-cream transition-colors"
            >
              Sign In
            </button>
          )}

          <button
            onClick={() => navigate('/cart')}
            className={'relative font-body text-xs tracking-widest uppercase transition-colors ' +
              (location.pathname === '/cart' ? 'text-elvar-gold' : 'text-elvar-muted hover:text-elvar-cream')}
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-elvar-gold text-elvar-bg text-[9px] font-bold flex items-center justify-center leading-none">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>
        </nav>

        <div className="flex md:hidden items-center gap-4">
          <button onClick={() => navigate('/cart')} className="relative text-elvar-muted">
            <span className="sr-only">Cart</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-elvar-gold text-elvar-bg text-[9px] font-bold flex items-center justify-center">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );

  const Layout = ({ children }: { children: ReactElement }) => (
    <div>
      {!hideChrome && <AnnouncementBar />}
      {!hideChrome && <NavBar />}
      {!hideChrome && <div style={{ height: 100 }} />}
      
      {children}
      
      {/* WhatsApp Button එක මෙතන තියෙන නිසා හැම පිටුවකම පේනවා */}
      {!hideChrome && <WhatsAppButton />}
      
      {!hideChrome && <Footer />}
    </div>
  );

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home {...({ onGoToCart: () => navigate('/cart') } as any)} />} />
        <Route path="/collection/:category" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage onCheckout={() => navigate('/checkout')} onContinue={() => navigate('/')} onLogin={() => navigate('/customer-login')} />} />
        <Route path="/checkout" element={<CheckoutForm onSuccess={() => navigate('/')} onCancel={() => navigate('/cart')} />} />
        <Route path="/customer-login" element={<CustomerLogin onSuccess={() => navigate('/')} onBack={() => navigate('/')} />} />
        <Route path="/my-orders" element={<MyOrders onBack={() => navigate('/')} />} />
        <Route path="/elvar-portal" element={<AdminLogin />} />
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard onLogout={() => { logout(); clearCart(); navigate('/'); }} />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

const App = (): ReactElement => (
  <AuthProvider>
    <CartProvider>
      <Router>
        <AppRoutes />
      </Router>
    </CartProvider>
  </AuthProvider>
);

export default App;