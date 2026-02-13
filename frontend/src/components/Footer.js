import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      data-testid="main-footer"
      className="bg-[hsl(var(--background-secondary))] mt-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div data-testid="footer-brand-section">
            <h3 className="text-2xl font-serif font-bold mb-4">Kidzo</h3>
            <p className="text-sm text-[hsl(var(--foreground-secondary))] leading-relaxed mb-6">
              Premium products for your loved ones – because they're both family.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                data-testid="social-facebook-link"
                className="hover:text-[hsl(var(--accent-primary))] transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                data-testid="social-instagram-link"
                className="hover:text-[hsl(var(--accent-primary))] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                data-testid="social-twitter-link"
                className="hover:text-[hsl(var(--accent-primary))] transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                data-testid="social-email-link"
                className="hover:text-[hsl(var(--accent-primary))] transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div data-testid="footer-shop-section">
            <h4 className="text-sm uppercase tracking-wider font-semibold mb-4">
              Shop
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/collections/dogs"
                  data-testid="footer-dogs-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Dog Products
                </Link>
              </li>
              <li>
                <Link
                  to="/collections/kids"
                  data-testid="footer-kids-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Kids Products
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  data-testid="footer-bestsellers-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  data-testid="footer-newarrivals-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* About Column */}
          <div data-testid="footer-about-section">
            <h4 className="text-sm uppercase tracking-wider font-semibold mb-4">
              About
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  data-testid="footer-about-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  data-testid="footer-contact-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  data-testid="footer-faq-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies Column */}
          <div data-testid="footer-policies-section">
            <h4 className="text-sm uppercase tracking-wider font-semibold mb-4">
              Policies
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/policies/shipping"
                  data-testid="footer-shipping-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/returns"
                  data-testid="footer-returns-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/privacy"
                  data-testid="footer-privacy-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/terms"
                  data-testid="footer-terms-link"
                  className="text-sm text-[hsl(var(--foreground-secondary))] hover:text-[hsl(var(--accent-primary))]"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[hsl(var(--border))]">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-[hsl(var(--foreground-muted))]">
              © 2026 Kidzo. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png"
                alt="Visa"
                className="h-6 opacity-60"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/1200px-MasterCard_Logo.svg.png"
                alt="Mastercard"
                className="h-6 opacity-60"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png"
                alt="PayPal"
                className="h-6 opacity-60"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;