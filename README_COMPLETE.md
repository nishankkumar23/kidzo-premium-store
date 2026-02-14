# Kidzo Premium Store - Complete Codebase

## 📦 Overview

This is the complete separated frontend and backend code for the Kidzo premium eCommerce store.

**Stack:**
- **Frontend:** React 18 + Tailwind CSS + Shadcn UI
- **Backend:** FastAPI (Python) + MongoDB
- **Design:** Premium Soft Organic Luxury theme

---

## 📂 Project Structure

```
kidzo-premium-store/
├── frontend/          # React application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.css
│   ├── package.json
│   └── .env
│
├── backend/           # FastAPI application
│   ├── models/
│   ├── routes/
│   ├── database.py
│   ├── server_complete.py
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Frontend:** Node.js 18+ and Yarn
- **Backend:** Python 3.9+ and pip
- **Database:** MongoDB 5.0+ (local or Atlas)

### 1. Clone/Download the Code

All files are in `/app/` directory:
- Frontend: `/app/frontend/`
- Backend: `/app/backend/`

### 2. Setup Backend

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB URL

# Run the server
python server_complete.py
```

**Backend will run on:** http://localhost:8001

### 3. Setup Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
yarn install

# Set up environment variables
cp .env.example .env
# Edit .env with backend URL

# Run development server
yarn start
```

**Frontend will run on:** http://localhost:3000

---

## 🔧 Configuration

### Backend Environment Variables

**File:** `/app/backend/.env`

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=kidzo_store
PORT=8001
```

### Frontend Environment Variables

**File:** `/app/frontend/.env`

```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

---

## 📚 API Documentation

Once backend is running, visit:
- **Swagger UI:** http://localhost:8001/docs
- **ReDoc:** http://localhost:8001/redoc

### API Endpoints

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get single product
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/featured/bestsellers` - Get bestsellers
- `POST /api/products` - Create product (admin)
- `PUT /api/products/{id}` - Update product (admin)
- `DELETE /api/products/{id}` - Delete product (admin)

#### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/{orderId}` - Get order details
- `GET /api/orders/customer/{email}` - Get customer orders
- `PUT /api/orders/{orderId}/status` - Update order status (admin)

#### Customers
- `POST /api/customers/newsletter/subscribe` - Newsletter subscription
- `POST /api/customers/contact` - Submit contact form
- `GET /api/customers/contact/messages` - Get all messages (admin)

#### Health
- `GET /api/health` - API health check

---

## 📁 Key Files Explained

### Backend

**Models:**
- `models/product.py` - Product data models
- `models/order.py` - Order and order item models
- `models/customer.py` - Customer and contact models

**Routes:**
- `routes/products.py` - Product API endpoints
- `routes/orders.py` - Order management endpoints
- `routes/customers.py` - Customer & newsletter endpoints

**Core:**
- `server_complete.py` - Main FastAPI application
- `database.py` - MongoDB connection and setup

### Frontend

**Pages:**
- `pages/Homepage.js` - Main landing page
- `pages/ProductPage.js` - Individual product details
- `pages/CollectionPage.js` - Product listings by category
- `pages/AboutPage.js` - Brand story
- `pages/ContactPage.js` - Contact form
- `pages/FAQPage.js` - FAQ with accordions
- `pages/PolicyPage.js` - Policies (shipping, returns, etc.)

**Components:**
- `components/Navigation.js` - Header with cart
- `components/Footer.js` - Footer with links
- `components/ui/` - Shadcn UI components

**Services:**
- `services/api.js` - API client for backend calls

**Styles:**
- `index.css` - Premium design system (colors, fonts, components)
- `App.css` - Global app styles

---

## 🎨 Design System

### Colors

```css
--cream: #FDFBF7 (Background)
--warm-beige: #F5F1E8 (Secondary background)
--terracotta: #E09F7D (Primary CTA)
--sage: #8DA399 (Trust badges)
--charcoal: #333333 (Text)
```

### Typography

- **Headings:** Fraunces (Serif)
- **Body:** Manrope (Sans-serif)
- **Sizes:** H1: 60-80px, H2: 40-48px, Body: 16-18px

### Components

- **Buttons:** Pill-shaped with terracotta color
- **Cards:** 24px border-radius with soft shadows
- **Navigation:** Glassmorphic sticky header
- **Sections:** 96px vertical padding

---

## 🛠️ Development

### Adding New Product

**Backend:**
```bash
curl -X POST http://localhost:8001/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Anti-Itch Dog Shampoo",
    "description": "Premium formula for sensitive skin",
    "price": 499,
    "originalPrice": 599,
    "category": "Dogs",
    "images": ["https://kidzo.club/cdn/shop/files/5272161821.jpg"],
    "benefits": ["Natural ingredients", "pH balanced"]
  }'
```

### Testing API

```bash
# Health check
curl http://localhost:8001/api/health

# Get all products
curl http://localhost:8001/api/products

# Get dogs products
curl http://localhost:8001/api/products/category/dogs
```

---

## 📦 Deployment

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Connect repo to Vercel/Netlify
3. Set environment variables:
   - `REACT_APP_BACKEND_URL=https://your-api.com`
4. Deploy

### Backend (Railway/Render/Heroku)

1. Push code to GitHub
2. Connect repo to hosting platform
3. Set environment variables:
   - `MONGO_URL=mongodb+srv://...`
   - `DB_NAME=kidzo_store`
4. Deploy

### MongoDB (Atlas)

1. Create account at mongodb.com/atlas
2. Create cluster
3. Get connection string
4. Add to backend `.env`

---

## 🐛 Troubleshooting

### Backend won't start

**Issue:** `ModuleNotFoundError`
**Fix:** `pip install -r requirements.txt`

**Issue:** Can't connect to MongoDB
**Fix:** Check `MONGO_URL` in `.env`, ensure MongoDB is running

### Frontend won't connect to backend

**Issue:** CORS error
**Fix:** Ensure backend is running and `REACT_APP_BACKEND_URL` is correct

**Issue:** API calls failing
**Fix:** Check browser console, verify backend `/api/health` endpoint

### Styles not loading

**Issue:** Premium styles not showing
**Fix:** Clear browser cache, check `index.css` is imported

---

## 📱 Testing

### Manual Testing

1. **Homepage:** Check hero, categories, products
2. **Product Page:** Test add to cart, size selection
3. **Cart:** Add/remove items, update quantities
4. **Checkout:** Place test order
5. **Contact Form:** Submit message
6. **Newsletter:** Subscribe
7. **Mobile:** Test on real devices

### Automated Testing (Optional)

```bash
# Frontend tests
cd frontend
yarn test

# Backend tests
cd backend
pytest
```

---

## 🔐 Security

**Important for Production:**

1. **Environment Variables:**
   - Never commit `.env` files
   - Use secrets management

2. **CORS:**
   - Update `allow_origins` in `server_complete.py`
   - Set to your frontend domain only

3. **Database:**
   - Use MongoDB Atlas with authentication
   - Enable IP whitelist

4. **API Rate Limiting:**
   - Add rate limiting middleware
   - Protect against abuse

---

## 📞 Support

### Documentation
- **React:** https://react.dev
- **FastAPI:** https://fastapi.tiangolo.com
- **MongoDB:** https://docs.mongodb.com
- **Tailwind:** https://tailwindcss.com

### Issues
If you encounter issues:
1. Check backend logs
2. Check browser console
3. Verify environment variables
4. Ensure MongoDB is running

---

## 🎯 Next Steps

1. ✅ **Add Products:** Use API or admin panel
2. ✅ **Configure Payments:** Integrate Razorpay/Stripe
3. ✅ **Set up Email:** Configure SendGrid/Resend
4. ✅ **Add Analytics:** Google Analytics
5. ✅ **Deploy:** Vercel + Railway/Render
6. ✅ **Domain:** Point kidzo.club to deployment

---

## 📄 License

MIT License - Free to use for commercial projects

---

**Built with ❤️ for Kidzo Premium Store**
