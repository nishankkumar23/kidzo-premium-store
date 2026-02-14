/**
 * ============================================
 * TESTIMONIAL CARD COMPONENT
 * ============================================
 * 
 * Reusable testimonial/review card component
 */

/**
 * Create a testimonial card HTML element
 * @param {Object} testimonial - Testimonial data
 * @param {string} testimonial.name - Customer name
 * @param {string} testimonial.location - Customer location
 * @param {string} testimonial.text - Review text
 * @param {number} testimonial.rating - Star rating (1-5)
 * @param {string} [testimonial.avatar] - Avatar image URL (optional)
 * @returns {string} HTML string
 */
function createTestimonialCard(testimonial) {
    const stars = Array(testimonial.rating).fill().map(() => `
        <svg viewBox="0 0 24 24" class="w-4 h-4 fill-accent">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
    `).join('');
    
    return `
        <div class="testimonial-card">
            <div class="testimonial-stars flex gap-1 mb-4">
                ${stars}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="testimonial-avatar">
                    ${testimonial.avatar 
                        ? `<img src="${testimonial.avatar}" alt="${testimonial.name}">`
                        : ''
                    }
                </div>
                <div>
                    <p class="testimonial-name">${testimonial.name}</p>
                    <p class="testimonial-location">${testimonial.location}</p>
                </div>
            </div>
        </div>
    `;
}

/**
 * Create testimonial grid
 * @param {Array} testimonials - Array of testimonial objects
 * @returns {string} HTML string
 */
function createTestimonialGrid(testimonials) {
    return testimonials.map(t => createTestimonialCard(t)).join('');
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createTestimonialCard, createTestimonialGrid };
}
