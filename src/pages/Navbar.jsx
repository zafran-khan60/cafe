import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Navbar.css';

export const Navbar = ({ cart = [] }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
      >
        <div className="navbar-container">
          <div className="navbar-inner">

            {/* Logo */}
            <Link to="/" className="logo">
              MAZBAN
            </Link>

            {/* Desktop Links */}
            <div className="nav-links">
              <Link to="/">HOME</Link>
              <Link to="/menu">MENU</Link>
              <Link to="/events">EVENTS</Link>
              <Link to="/shade-hall">SHADE HALL</Link>
              <Link to="/about">ABOUT</Link>
              <Link to="/contact">CONTACT</Link>
            </div>

            {/* Right Side */}
            <div className="nav-actions">
              <Link to="/login" className="login-btn">
                LOGIN
              </Link>

              <Link to="/cart" className="cart-btn">
                <ShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="cart-count">{cartItemCount}</span>
                )}
              </Link>

              <button
                className="mobile-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>

          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="mobile-menu"
          >
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>HOME</Link>
            <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)}>MENU</Link>
            <Link to="/events" onClick={() => setIsMobileMenuOpen(false)}>EVENTS</Link>
            <Link to="/shade-hall" onClick={() => setIsMobileMenuOpen(false)}>SHADE HALL</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>ABOUT</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>CONTACT</Link>
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>LOGIN</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};



 