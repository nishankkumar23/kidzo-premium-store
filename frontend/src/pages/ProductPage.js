import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Shield, Truck, RefreshCw, Star } from 'lucide-react';
import { toast } from 'sonner';

const ProductPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');

  const product = {
    id,
    name: 'Anti-Itch Dog Shampoo - Ditch to Itch 300ml',
    price: 499,
    originalPrice: 599,
    rating: 4.8,
    reviews: 127,
    description: 'Premium anti-itch dog shampoo specially formulated to provide relief from itching and irritation. Made with natural ingredients, this gentle formula is perfect for dogs with sensitive skin. The 300ml bottle provides long-lasting care for your furry friend.',
    image: 'https://kidzo.club/cdn/shop/files/5272161821.jpg',
    images: [
      'https://kidzo.club/cdn/shop/files/5272161821.jpg',
      'https://kidzo.club/cdn/shop/files/4570789678.jpg',
      'https://images.unsplash.com/photo-1592260368948-7789d2480b5a'
    ],
    sizes: ['300ml', '500ml', '1L'],
    benefits: [
      'Provides instant relief from itching and irritation',
      'Made with natural and safe ingredients',
      'pH balanced formula for sensitive skin',
      'Gentle enough for regular use',
      'Helps maintain healthy coat and skin',
      'Free from harsh chemicals and parabens'
    ]
  };

  const handleAddToCart = () => {
    toast.success('Added to cart!', {
      description: `${product.name} (x${quantity}) has been added to your cart.`
    });
  };

  return (
    <div data-testid="product-page" className="min-h-screen py-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div data-testid="product-images-section">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-soft mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-xl overflow-hidden cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div data-testid="product-info-section">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'fill-[hsl(var(--accent-primary))] text-[hsl(var(--accent-primary))]' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-sm text-[hsl(var(--foreground-muted))]">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <h1
                data-testid="product-title"
                className="text-4xl md:text-5xl font-serif font-bold mb-4"
              >
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span
                  data-testid="product-price"
                  className="text-3xl font-bold text-[hsl(var(--accent-primary))]"
                >
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-[hsl(var(--foreground-muted))] line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            <p
              data-testid="product-description"
              className="text-[hsl(var(--foreground-secondary))] mb-8 leading-relaxed"
            >
              {product.description}
            </p>

            {/* Benefits */}
            <div data-testid="product-benefits" className="mb-8">
              <h3 className="font-semibold mb-4">Key Benefits:</h3>
              <ul className="space-y-2">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[hsl(var(--accent-secondary))] mr-2">✓</span>
                    <span className="text-sm text-[hsl(var(--foreground-secondary))]">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Size Selection */}
            <div data-testid="size-selector" className="mb-8">
              <label className="block font-semibold mb-3">Size:</label>
              <div className="flex gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    data-testid={`size-${size.toLowerCase()}`}
                    onClick={() => setSelectedSize(size.toLowerCase())}
                    className={`px-6 py-3 rounded-full border-2 transition-all ${
                      selectedSize === size.toLowerCase()
                        ? 'border-[hsl(var(--accent-primary))] bg-[hsl(var(--accent-primary))]/10 text-[hsl(var(--accent-primary))]'
                        : 'border-[hsl(var(--border))] hover:border-[hsl(var(--accent-primary))]/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div data-testid="quantity-selector" className="mb-8">
              <label className="block font-semibold mb-3">Quantity:</label>
              <div className="flex items-center gap-4">
                <button
                  data-testid="quantity-decrease"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border-2 border-[hsl(var(--border))] hover:border-[hsl(var(--accent-primary))] transition-colors"
                >
                  -
                </button>
                <span data-testid="quantity-value" className="text-lg font-semibold w-12 text-center">
                  {quantity}
                </span>
                <button
                  data-testid="quantity-increase"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border-2 border-[hsl(var(--border))] hover:border-[hsl(var(--accent-primary))] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              data-testid="add-to-cart-button"
              onClick={handleAddToCart}
              size="lg"
              className="w-full rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90 text-white py-6 text-lg font-semibold mb-6"
            >
              Add to Cart - ₹{(product.price * quantity).toFixed(0)}
            </Button>

            {/* Trust Badges */}
            <div data-testid="trust-badges" className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center">
                <Shield className="mx-auto mb-2 text-[hsl(var(--accent-secondary))]" size={24} />
                <p className="text-xs text-[hsl(var(--foreground-muted))]">Secure Payment</p>
              </div>
              <div className="text-center">
                <Truck className="mx-auto mb-2 text-[hsl(var(--accent-secondary))]" size={24} />
                <p className="text-xs text-[hsl(var(--foreground-muted))]">Fast Shipping</p>
              </div>
              <div className="text-center">
                <RefreshCw className="mx-auto mb-2 text-[hsl(var(--accent-secondary))]" size={24} />
                <p className="text-xs text-[hsl(var(--foreground-muted))]">Easy Returns</p>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div data-testid="product-faq">
              <h3 className="font-semibold mb-4">Frequently Asked Questions</h3>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger data-testid="faq-shipping">Shipping Information</AccordionTrigger>
                  <AccordionContent>
                    We offer fast and secure shipping worldwide. Orders are typically processed within 1-2 business days and delivered within 5-7 business days.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger data-testid="faq-returns">Return Policy</AccordionTrigger>
                  <AccordionContent>
                    We offer a 30-day money-back guarantee. If you're not satisfied with your purchase, you can return it for a full refund.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger data-testid="faq-care">Care Instructions</AccordionTrigger>
                  <AccordionContent>
                    Store in a cool, dry place. For best results, use once a week or as needed. Avoid contact with eyes.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div data-testid="reviews-section" className="mt-24">
          <h2 className="text-3xl font-serif font-semibold mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div
                key={i}
                data-testid={`review-${i}`}
                className="bg-white rounded-2xl p-6 shadow-soft"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} className="fill-[hsl(var(--accent-primary))] text-[hsl(var(--accent-primary))]" />
                  ))}
                </div>
                <p className="text-[hsl(var(--foreground-secondary))] mb-4">
                  "Excellent product! My dog's coat has never looked better. Highly recommended."
                </p>
                <p className="font-semibold">Jane D.</p>
                <p className="text-sm text-[hsl(var(--foreground-muted))]">Verified Purchase</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;