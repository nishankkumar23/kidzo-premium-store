import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Filter, ChevronDown } from 'lucide-react';

const CollectionPage = () => {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState('featured');

  const products = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `${category === 'dogs' ? 'Dog Care' : 'Kids Safety'} Product ${i + 1}`,
    category: category,
    price: 499 + i * 100,
    image: category === 'dogs' 
      ? 'https://kidzo.club/cdn/shop/files/5272161821.jpg'
      : 'https://images.unsplash.com/photo-1556959075-11943fccf5c9'
  }));

  return (
    <div data-testid="collection-page" className="min-h-screen">
      {/* Collection Header */}
      <div className="relative h-[40vh] flex items-center justify-center bg-[hsl(var(--background-secondary))]">
        <div className="text-center px-6">
          <p className="text-sm uppercase tracking-wider text-[hsl(var(--foreground-muted))] mb-4">
            Collection
          </p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold capitalize">
            {category}
          </h1>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <p className="text-[hsl(var(--foreground-secondary))]">
            {products.length} products
          </p>
          <div className="flex items-center gap-4">
            <Button
              data-testid="filter-button"
              variant="outline"
              className="rounded-full"
            >
              <Filter className="mr-2" size={18} />
              Filters
            </Button>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger
                data-testid="sort-select"
                className="w-[200px] rounded-full"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              data-testid={`collection-product-${product.id}`}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-soft hover:shadow-xl transition-all"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-semibold text-[hsl(var(--accent-primary))]">
                    ${product.price}
                  </span>
                  <Button
                    size="sm"
                    className="rounded-full bg-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))]/90"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionPage;