import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';

const ProductCard = ({ product }) => {
  return (
    <div
      data-testid={`product-card-${product.id}`}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-soft hover:shadow-xl transition-all duration-300"
    >
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider bg-white/80 backdrop-blur-md border border-white/20 shadow-sm">
                {product.badge}
              </span>
            </div>
          )}
          <button
            data-testid={`wishlist-${product.id}`}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart size={18} />
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-6">
        <Link to={`/product/${product.id}`}>
          <p className="text-xs uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-2">
            {product.category}
          </p>
          <h3 className="font-serif text-lg font-semibold mb-2 group-hover:text-[hsl(var(--accent-primary))] transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <div>
            {product.originalPrice && (
              <span className="text-sm text-[hsl(var(--foreground-muted))] line-through mr-2">
                ₹{product.originalPrice}
              </span>
            )}
            <span className="text-xl font-semibold text-[hsl(var(--accent-primary))]">
              ₹{product.price}
            </span>
          </div>
          <Button
            data-testid={`quick-add-${product.id}`}
            size="sm"
            className="rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90 text-white px-6"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

const Homepage = () => {
  const featuredProducts = [
    {
      id: 1,
      name: 'Anti-Itch Dog Shampoo - Ditch to Itch 300ml',
      category: 'Dogs',
      price: 499,
      originalPrice: 599,
      image: 'https://kidzo.club/cdn/shop/files/5272161821.jpg',
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Anti-Itch Dog Shampoo - Pack of 2',
      category: 'Dogs',
      price: 899,
      originalPrice: 1099,
      image: 'https://kidzo.club/cdn/shop/files/4570789678.jpg',
      badge: 'Value Pack'
    },
    {
      id: 3,
      name: 'Premium Dog Care Kit',
      category: 'Dogs',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1592260368948-7789d2480b5a',
      badge: 'New'
    },
    {
      id: 4,
      name: 'Kids & Pets Safety Bundle',
      category: 'Dogs & Kids',
      price: 1599,
      originalPrice: 1899,
      image: 'https://images.unsplash.com/photo-1681392067024-1223e4f3454f',
      badge: 'Bundle'
    }
  ];

  return (
    <div data-testid="homepage" className="grain-texture">
      {/* Hero Section */}
      <section
        data-testid="hero-section"
        className="relative h-[90vh] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1769117438403-4d22358c8132"
            alt="Boy playing with golden retriever puppy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl">
          <p
            data-testid="hero-subtitle"
            className="text-sm md:text-base tracking-widest uppercase text-white/90 mb-4"
          >
            Premium Quality for Your Loved Ones
          </p>
          <h1
            data-testid="hero-title"
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 text-balance leading-tight"
          >
            Because they're both family
          </h1>
          <p
            data-testid="hero-description"
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Discover thoughtfully crafted products for dogs and kids – designed with love, safety, and premium quality in mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              data-testid="hero-cta-shop"
              size="lg"
              className="rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90 text-white px-10 py-6 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              onClick={() => window.location.href = '/collections/dogs'}
            >
              Shop Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              data-testid="hero-cta-story"
              size="lg"
              variant="outline"
              className="rounded-full bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 px-10 py-6 text-lg"
              onClick={() => window.location.href = '/about'}
            >
              Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section
        data-testid="categories-section"
        className="py-24 max-w-[1400px] mx-auto px-6 md:px-12"
      >
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
            Explore Collections
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-balance">
            Shop by category
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Dogs Category */}
          <Link
            to="/collections/dogs"
            data-testid="category-dogs"
            className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft hover:shadow-xl transition-all"
          >
            <img
              src="https://images.unsplash.com/photo-1749397947099-b183475bd5a4"
              alt="Dog Products"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-2">
                For Dogs
              </h3>
              <p className="text-white/90 mb-4">
                Premium products for your furry companion
              </p>
              <div className="flex items-center text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                Shop Now
                <ArrowRight className="ml-2" size={16} />
              </div>
            </div>
          </Link>

          {/* Kids Category */}
          <Link
            to="/collections/kids"
            data-testid="category-kids"
            className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft hover:shadow-xl transition-all"
          >
            <img
              src="https://images.unsplash.com/photo-1556959075-11943fccf5c9"
              alt="Kids Products"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-2">
                For Kids
              </h3>
              <p className="text-white/90 mb-4">
                Safe and delightful products for children
              </p>
              <div className="flex items-center text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                Shop Now
                <ArrowRight className="ml-2" size={16} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section
        data-testid="bestsellers-section"
        className="py-24 bg-[hsl(var(--background-secondary))]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
              Customer Favorites
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-balance">
              Best sellers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              data-testid="view-all-products"
              variant="outline"
              className="rounded-full px-8 py-6 text-base"
            >
              View All Products
              <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Kidzo */}
      <section
        data-testid="why-kidzo-section"
        className="py-24 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
              Why Choose Kidzo
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold mb-6 text-balance">
              Quality you can trust
            </h2>
            <p className="text-lg text-[hsl(var(--foreground-secondary))] leading-relaxed mb-8">
              At Kidzo, we understand that dogs and kids are both precious members of your family. That's why every product we offer is carefully selected for safety, quality, and joy.
            </p>
            <div className="space-y-6">
              <div data-testid="trust-badge-premium" className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[hsl(var(--accent-secondary))]/20 flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Premium Quality</h4>
                  <p className="text-sm text-[hsl(var(--foreground-secondary))]">
                    Carefully curated products from trusted brands worldwide
                  </p>
                </div>
              </div>
              <div data-testid="trust-badge-safe" className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[hsl(var(--accent-secondary))]/20 flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Safety First</h4>
                  <p className="text-sm text-[hsl(var(--foreground-secondary))]">
                    All products tested and certified for child and pet safety
                  </p>
                </div>
              </div>
              <div data-testid="trust-badge-shipping" className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[hsl(var(--accent-secondary))]/20 flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Global Shipping</h4>
                  <p className="text-sm text-[hsl(var(--foreground-secondary))]">
                    Fast and secure delivery to US, UK, Europe and beyond
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1681392067024-1223e4f3454f"
              alt="Boy with dog in nature"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        data-testid="testimonials-section"
        className="py-24 bg-[hsl(var(--background-secondary))]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-balance">
              Loved by families worldwide
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Priya S.', location: 'Mumbai, India', text: 'The Anti-Itch shampoo is amazing! My dog\'s skin issues have improved dramatically. Highly recommended!' },
              { name: 'Rajesh K.', location: 'Delhi, India', text: 'Quality products at great prices. My kids love playing with our dog, and I feel safe knowing we use Kidzo products.' },
              { name: 'Ananya M.', location: 'Bangalore, India', text: 'Finally found a brand that cares about both pets and kids. The shampoo works wonders and smells great!' }
            ].map((testimonial, i) => (
              <div
                key={i}
                data-testid={`testimonial-${i + 1}`}
                className="bg-white rounded-2xl p-8 shadow-soft"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, index) => (
                    <span key={index} className="text-[hsl(var(--accent-primary))] text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-[hsl(var(--foreground-secondary))] mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-[hsl(var(--accent-primary))]/20 mr-4"></div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-[hsl(var(--foreground-muted))]">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        data-testid="newsletter-section"
        className="py-24 max-w-[1400px] mx-auto px-6 md:px-12"
      >
        <div className="bg-[hsl(var(--accent-primary))] rounded-2xl p-12 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-white mb-4">
            Join the Kidzo family
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to get special offers, free giveaways, and exclusive deals.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              data-testid="newsletter-input"
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button
              data-testid="newsletter-submit"
              className="rounded-full bg-white text-[hsl(var(--accent-primary))] hover:bg-white/90 px-8 py-4 font-semibold"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;