# Kidzo - Premium eCommerce Theme

A beautiful, production-ready eCommerce theme for premium dog and kids products. Built with modern HTML, CSS, and JavaScript.

![Kidzo Theme Preview](https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200&q=80)

## Features

- **Premium Design** - Clean, minimal, luxury pet store aesthetic
- **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **Modern UI Components** - Product cards, testimonials, Instagram feed
- **Interactive Elements** - Cart drawer, search modal, mobile menu
- **Performance Optimized** - Lazy loading images, efficient CSS/JS
- **Accessibility Ready** - Proper ARIA labels, keyboard navigation
- **Easy Customization** - CSS variables, well-documented code

## Folder Structure

```
kidzo-shopify-theme/
├── assets/
│   ├── images/         # Product and banner images
│   └── icons/          # SVG icons (favicon, payment icons)
├── components/         # Reusable UI components (for future use)
├── sections/           # Shopify sections (for Liquid conversion)
├── styles/
│   └── main.css        # Main stylesheet with CSS variables
├── scripts/
│   └── main.js         # Main JavaScript with all functionality
├── index.html          # Main entry file
└── README.md           # This file
```

## Quick Start

1. **Download** the entire `kidzo-shopify-theme` folder
2. **Open** `index.html` in your browser
3. That's it! The theme runs directly without any build process

## Customization

### Colors

Edit the CSS variables in `styles/main.css`:

```css
:root {
    --color-cream: #FAF8F5;        /* Background */
    --color-accent: #C4A484;       /* Primary accent (buttons, links) */
    --color-charcoal: #2C2C2C;     /* Text color */
    --color-soft-black: #1A1A1A;   /* Footer, dark elements */
}
```

### Typography

The theme uses two Google Fonts:
- **Cormorant Garamond** - Headings (elegant serif)
- **Inter** - Body text (modern sans-serif)

### Products

Edit the `products` array in `scripts/main.js`:

```javascript
const products = [
    {
        id: 1,
        name: 'Product Name',
        category: 'Category',
        price: 499,
        originalPrice: 599, // null if no discount
        image: 'image-url.jpg',
        badge: 'Best Seller' // null if no badge
    },
    // ... more products
];
```

## Key Sections

| Section | Description |
|---------|-------------|
| Hero | Full-screen banner with CTA buttons |
| Categories | Two-column grid for Dogs/Kids collections |
| Best Sellers | Product grid with hover effects |
| Why Choose Us | Trust badges and brand story |
| Testimonials | Customer reviews carousel |
| Newsletter | Email subscription form |
| Instagram | Social media feed grid |
| Footer | Links, contact info, social icons |

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Features

- Tailwind CSS via CDN (minimal custom CSS)
- Lazy loading for images below the fold
- CSS animations triggered by Intersection Observer
- Optimized SVG icons
- No jQuery dependencies

## Converting to Shopify

To use this theme on Shopify:

1. Each section can be converted to a Shopify section with Liquid
2. Replace static products with `{% for product in collection.products %}`
3. Connect forms to Shopify's newsletter and cart APIs
4. Add Shopify theme settings for easy customization

## License

This theme is provided for educational and commercial use. Feel free to modify and use it for your projects.

## Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: Custom SVG
- Fonts: [Google Fonts](https://fonts.google.com)

---

Made with ❤️ for Kidzo
