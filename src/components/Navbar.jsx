import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
        else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          Tole<span className="text-primary">NS</span>tone
        </Link>

        {/* Desktop Menu */}
        <div className="nav-links desktop-only">
          <button onClick={() => handleNavClick('home')} className="nav-text-btn">Home</button>
          <button onClick={() => handleNavClick('categories')} className="nav-text-btn">Categories</button>
          <button onClick={() => handleNavClick('about')} className="nav-text-btn">About</button>
        </div>

        <div className="nav-actions desktop-only">
          <button className="cart-btn" aria-label="Cart" onClick={() => navigate('/cart')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={24} />
            <span style={{ fontWeight: '600', fontSize: '1rem', color: 'var(--color-text)' }} className="desktop-only">Checkout</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Sign In</button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-toggle mobile-only" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => handleNavClick('home')} className="nav-text-btn-mobile">Home</button>
          <button onClick={() => handleNavClick('categories')} className="nav-text-btn-mobile">Categories</button>
          <button onClick={() => handleNavClick('about')} className="nav-text-btn-mobile">About</button>
          <button className="btn btn-secondary" style={{marginTop: '1rem'}} onClick={() => { setMobileMenuOpen(false); navigate('/cart'); }}>Checkout ({totalItems})</button>
          <button className="btn btn-primary" style={{marginTop: '1rem'}} onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}>Sign In</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
