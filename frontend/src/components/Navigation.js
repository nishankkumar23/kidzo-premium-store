import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Heart } from 'lucide-react';
import { Button } from './ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      data-testid="main-navigation"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glassmorphism shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" data-testid="logo-link" className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-[hsl(var(--foreground))]">
              Kidzo
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/collections/dogs"
              data-testid="nav-dogs-link"
              className="text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
            >
              Dogs
            </Link>
            <Link
              to="/collections/kids"
              data-testid="nav-kids-link"
              className="text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
            >
              Kids
            </Link>
            <Link
              to="/about"
              data-testid="nav-about-link"
              className="text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
            >
              Our Story
            </Link>
            <Link
              to="/contact"
              data-testid="nav-contact-link"
              className="text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
            >
              Contact
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button
              data-testid="search-button"
              className="hover:text-[hsl(var(--accent-primary))] transition-colors"
            >
              <Search size={20} />
            </button>
            <button
              data-testid="wishlist-button"
              className="hover:text-[hsl(var(--accent-primary))] transition-colors hidden md:block"
            >
              <Heart size={20} />
            </button>
            <button
              data-testid="cart-button"
              className="hover:text-[hsl(var(--accent-primary))] transition-colors relative"
            >
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-[hsl(var(--accent-primary))] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <button
              data-testid="mobile-menu-button"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            data-testid="mobile-menu"
            className="md:hidden pb-6 pt-2 space-y-4"
          >
            <Link
              to="/collections/dogs"
              data-testid="mobile-nav-dogs-link"
              className="block text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dogs
            </Link>
            <Link
              to="/collections/kids"
              data-testid="mobile-nav-kids-link"
              className="block text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Kids
            </Link>
            <Link
              to="/about"
              data-testid="mobile-nav-about-link"
              className="block text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Story
            </Link>
            <Link
              to="/contact"
              data-testid="mobile-nav-contact-link"
              className="block text-sm uppercase tracking-wider hover:text-[hsl(var(--accent-primary))] font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;