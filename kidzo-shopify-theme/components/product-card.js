/**
 * ============================================
 * PRODUCT CARD COMPONENT
 * ============================================
 * 
 * Reusable product card component
 * Usage: Import and call createProductCard(product)
 */

/**
 * Create a product card HTML element
 * @param {Object} product - Product data
 * @param {number} product.id - Product ID
 * @param {string} product.name - Product name
 * @param {string} product.category - Product category
 * @param {number} product.price - Current price
 * @param {number|null} product.originalPrice - Original price (for discounts)
 * @param {string} product.image - Image URL
 * @param {string|null} product.badge - Badge text (e.g., "Best Seller")
 * @returns {string} HTML string
 */
function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <a href="/product/${product.id}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <button class="product-wishlist" aria-label="Add to wishlist" data-product-id="${product.id}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                </button>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title line-clamp-2">
                    <a href="/product/${product.id}">${product.name}</a>
                </h3>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <button class="btn-add-to-cart" data-product-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

/**
 * Create multiple product cards
 * @param {Array} products - Array of product objects
 * @returns {string} HTML string of all product cards
 */
function createProductGrid(products) {
    return products.map(product => createProductCard(product)).join('');
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createProductCard, createProductGrid };
}
