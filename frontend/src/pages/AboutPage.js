import React from 'react';
import { Heart, Shield, Globe } from 'lucide-react';

const AboutPage = () => {
  return (
    <div data-testid="about-page" className="min-h-screen">
      {/* Hero Section */}
      <div
        data-testid="about-hero"
        className="relative h-[60vh] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1556959075-11943fccf5c9"
            alt="Child hugging dog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="text-xl text-white/90">
            Where love for kids and dogs comes together
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 max-w-[1000px] mx-auto px-6 md:px-12">
        <div data-testid="story-content" className="prose prose-lg max-w-none">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-6">
            Because they're both family
          </h2>
          <p className="text-lg text-[hsl(var(--foreground-secondary))] leading-relaxed mb-6">
            At Kidzo, we believe that both kids and dogs deserve the same level of care, quality, and love. We understand the special bond between children and their furry companions, and we're here to support that beautiful relationship.
          </p>
          <p className="text-lg text-[hsl(var(--foreground-secondary))] leading-relaxed mb-6">
            Starting with our premium Anti-Itch Dog Shampoo, we're committed to providing safe, effective, and high-quality products for your beloved pets. Each product is carefully formulated with natural ingredients and tested to ensure the best care for your furry family members.
          </p>
          <p className="text-lg text-[hsl(var(--foreground-secondary))] leading-relaxed mb-6">
            Kidzo is built on the foundation of trust, quality, and the deep understanding that pets are family. We're constantly expanding our range to bring you more premium products that both kids and dogs can enjoy safely together.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section
        data-testid="values-section"
        className="py-24 bg-[hsl(var(--background-secondary))]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-center mb-16">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div data-testid="value-quality" className="text-center">
              <div className="w-16 h-16 rounded-full bg-[hsl(var(--accent-primary))]/20 flex items-center justify-center mx-auto mb-6">
                <Shield className="text-[hsl(var(--accent-primary))]" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">Quality First</h3>
              <p className="text-[hsl(var(--foreground-secondary))] leading-relaxed">
                We never compromise on quality. Every product is thoroughly vetted and tested before it reaches your home.
              </p>
            </div>
            <div data-testid="value-safety" className="text-center">
              <div className="w-16 h-16 rounded-full bg-[hsl(var(--accent-primary))]/20 flex items-center justify-center mx-auto mb-6">
                <Heart className="text-[hsl(var(--accent-primary))]" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">Made with Love</h3>
              <p className="text-[hsl(var(--foreground-secondary))] leading-relaxed">
                Every product is chosen with care and love, just as you would for your own family.
              </p>
            </div>
            <div data-testid="value-global" className="text-center">
              <div className="w-16 h-16 rounded-full bg-[hsl(var(--accent-primary))]/20 flex items-center justify-center mx-auto mb-6">
                <Globe className="text-[hsl(var(--accent-primary))]" size={32} />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">Global Standards</h3>
              <p className="text-[hsl(var(--foreground-secondary))] leading-relaxed">
                We source from the best brands worldwide and deliver to families across the globe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-24 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1681392067024-1223e4f3454f"
              alt="Boy with dog outdoors"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square rounded-2xl overflow-hidden shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1592260368948-7789d2480b5a"
              alt="Dog with premium accessories"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;