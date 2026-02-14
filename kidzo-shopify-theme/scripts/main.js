/**
 * ============================================
 * KIDZO - Main JavaScript
 * Premium eCommerce Theme for Dogs & Kids
 * ============================================
 */

// ============================================
// DATA - Products, Testimonials, Instagram
// ============================================

const products = [
    {
        id: 1,
        name: 'Anti-Itch Dog Shampoo - Ditch the Itch 300ml',
        category: 'Dogs',
        price: 499,
        originalPrice: 599,
        image: 'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=600&q=80',
        badge: 'Best Seller'
    },
    {
        id: 2,
        name: 'Premium Grooming Brush Set',
        category: 'Dogs',
        price: 799,
        originalPrice: 999,
        image: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=600&q=80',
        badge: 'New'
    },
    {
        id: 3,
        name: 'Natural Paw Balm - Organic',
        category: 'Dogs',
        price: 399,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
        badge: null
    },
    {
        id: 4,
        name: 'Kids & Pets Safety Bundle',
        category: 'Dogs & Kids',
        price: 1599,
        originalPrice: 1899,
        image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80',
        badge: 'Bundle'
    },
    {
        id: 5,
        name: 'Gentle Puppy Shampoo 250ml',
        category: 'Dogs',
        price: 349,
        originalPrice: 449,
        image: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=600&q=80',
        badge: null
    },
    {
        id: 6,
        name: 'Detangling Spray - Silk Coat',
        category: 'Dogs',
        price: 449,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&q=80',
        badge: 'Popular'
    },
    {
        id: 7,
        name: 'Organic Dog Treats - Chicken',
        category: 'Dogs',
        price: 299,
        originalPrice: 349,
        image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600&q=80',
        badge: null
    },
    {
        id: 8,
        name: 'Luxury Dog Bed - Medium',
        category: 'Dogs',
        price: 2499,
        originalPrice: 2999,
        image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80',
        badge: 'Premium'
    }
];

const testimonials = [
    {
        name: 'Priya Sharma',
        location: 'Mumbai, India',
        text: 'The Anti-Itch shampoo is amazing! My dog\'s skin issues have improved dramatically within just two weeks. Highly recommended for all pet parents!',
        rating: 5
    },
    {
        name: 'Rajesh Kumar',
        location: 'Delhi, India',
        text: 'Quality products at great prices. My kids love playing with our dog, and I feel safe knowing we use Kidzo products. The customer service is also exceptional.',
        rating: 5
    },
    {
        name: 'Ananya Mehta',
        location: 'Bangalore, India',
        text: 'Finally found a brand that genuinely cares about both pets and kids. The shampoo works wonders, smells divine, and my golden retriever\'s coat has never looked better!',
        rating: 5
    }
];

const instagramImages = [
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
    'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80',
    'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
    'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=400&q=80',
    'https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=400&q=80',
    'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400&q=80'
];

const cartItems = [
    {
        id: 1,
        name: 'Anti-Itch Dog Shampoo',
        price: 499,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=200&q=80'
    },
    {
        id: 2,
        name: 'Premium Grooming Brush Set',
        price: 899,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=200&q=80'
    }
];

// ============================================
// DOM ELEMENTS
// ============================================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const cartBtn = document.getElementById('cart-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartContent = document.getElementById('cart-content');
const closeCart = document.getElementById('close-cart');
const productGrid = document.getElementById('product-grid');
const testimonialsGrid = document.getElementById('testimonials-grid');
const instagramGrid = document.getElementById('instagram-grid');
const cartItemsContainer = document.getElementById('cart-items');
const newsletterForm = document.getElementById('newsletter-form');

// ============================================
// RENDER FUNCTIONS
// ============================================

/**
 * Render product cards to the grid
 */
function renderProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = products.slice(0, 8).map((product, index) => `
        <div class="product-card animate-fade-in" style="animation-delay: ${index * 100}ms">
            <div class="product-image">
                <a href="#">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <button class="product-wishlist" aria-label="Add to wishlist">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                </button>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title line-clamp-2">
                    <a href="#">${product.name}</a>
                </h3>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <button class="btn-add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * Render testimonial cards
 */
function renderTestimonials() {
    if (!testimonialsGrid) return;
    
    testimonialsGrid.innerHTML = testimonials.map((testimonial, index) => `
        <div class="testimonial-card animate-fade-in" style="animation-delay: ${index * 100}ms">
            <div class="testimonial-stars">
                ${Array(testimonial.rating).fill().map(() => `
                    <svg viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                `).join('')}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="testimonial-avatar"></div>
                <div>
                    <p class="testimonial-name">${testimonial.name}</p>
                    <p class="testimonial-location">${testimonial.location}</p>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Render Instagram feed
 */
function renderInstagram() {
    if (!instagramGrid) return;
    
    instagramGrid.innerHTML = instagramImages.map((image, index) => `
        <a href="#" class="instagram-item animate-fade-in" style="animation-delay: ${index * 50}ms">
            <img src="${image}" alt="Instagram post ${index + 1}" loading="lazy">
            <div class="instagram-overlay">
                <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
            </div>
        </a>
    `).join('');
}

/**
 * Render cart items
 */
function renderCartItems() {
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove item">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
            </button>
        </div>
    `).join('');
}

// ============================================
// CART FUNCTIONS
// ============================================

/**
 * Add product to cart
 * @param {number} productId - Product ID
 */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    updateCartCount();
    renderCartItems();
    showNotification(`${product.name} added to cart!`);
}

/**
 * Update item quantity in cart
 * @param {number} itemId - Item ID
 * @param {number} change - Quantity change (+1 or -1)
 */
function updateQuantity(itemId, change) {
    const item = cartItems.find(i => i.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartCount();
        renderCartItems();
    }
}

/**
 * Remove item from cart
 * @param {number} itemId - Item ID
 */
function removeFromCart(itemId) {
    const index = cartItems.findIndex(i => i.id === itemId);
    if (index > -1) {
        cartItems.splice(index, 1);
        updateCartCount();
        renderCartItems();
    }
}

/**
 * Update cart count badge
 */
function updateCartCount() {
    const cartCount = document.querySelector('#cart-btn span');
    if (cartCount) {
        const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// ============================================
// UI FUNCTIONS
// ============================================

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
}

/**
 * Open search modal
 */
function openSearch() {
    searchModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 100);
}

/**
 * Close search modal
 */
function closeSearchModal() {
    searchModal.classList.add('hidden');
    document.body.style.overflow = '';
    searchInput.value = '';
}

/**
 * Open cart drawer
 */
function openCart() {
    cartDrawer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        cartContent.classList.remove('translate-x-full');
    }, 10);
}

/**
 * Close cart drawer
 */
function closeCartDrawer() {
    cartContent.classList.add('translate-x-full');
    setTimeout(() => {
        cartDrawer.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

/**
 * Show notification toast
 * @param {string} message - Notification message
 */
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-soft-black text-white px-6 py-3 rounded-full shadow-lg z-50 animate-fade-in';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// EVENT LISTENERS
// ============================================

// Mobile menu toggle
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Search modal
if (searchBtn) {
    searchBtn.addEventListener('click', openSearch);
}

if (closeSearch) {
    closeSearch.addEventListener('click', closeSearchModal);
}

if (searchOverlay) {
    searchOverlay.addEventListener('click', closeSearchModal);
}

// Cart drawer
if (cartBtn) {
    cartBtn.addEventListener('click', openCart);
}

if (closeCart) {
    closeCart.addEventListener('click', closeCartDrawer);
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCartDrawer);
}

// Newsletter form
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        showNotification('Thanks for subscribing! Welcome to the Kidzo family.');
        e.target.reset();
    });
}

// Keyboard events
document.addEventListener('keydown', (e) => {
    // Close search on Escape
    if (e.key === 'Escape') {
        if (!searchModal.classList.contains('hidden')) {
            closeSearchModal();
        }
        if (!cartDrawer.classList.contains('hidden')) {
            closeCartDrawer();
        }
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('shadow-soft');
    } else {
        header.classList.remove('shadow-soft');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.product-card, .testimonial-card, .instagram-item').forEach(el => {
    observer.observe(el);
});

// ============================================
// INITIALIZE
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderTestimonials();
    renderInstagram();
    renderCartItems();
    
    console.log('🐕 Kidzo Theme Initialized');
});
