# Kidzo Premium Store - Full Stack Application

## 🎨 Premium eCommerce Platform

A beautiful, modern eCommerce platform for Kidzo - featuring premium design for dogs and kids products.

![Kidzo Preview](https://images.unsplash.com/photo-1769117438403-4d22358c8132?w=800)

### ✨ Features

- 🎨 Premium soft organic luxury design
- 📱 Fully responsive mobile-first layout
- 🛒 Complete eCommerce functionality
- 🚀 Fast loading and performance optimized
- 🔒 Secure FastAPI backend
- 📊 MongoDB database integration
- 💳 Payment gateway ready
- 📧 Newsletter and contact forms
- 🌍 Multi-currency support ready

### 🏗️ Tech Stack

**Frontend:**
- ⚛️ React 18
- 🎨 Tailwind CSS
- 🧩 Shadcn UI Components
- 🔀 React Router v6

**Backend:**
- ⚡ FastAPI (Python)
- 🍃 MongoDB
- ✅ Pydantic validation
- 🚀 Uvicorn server

**Design:**
- 🎭 Fraunces (Serif headings)
- 📝 Manrope (Body text)
- 🎨 Cream & Terracotta color palette

### 📦 Project Structure

```
kidzo-premium-store/
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   └── services/     # API services
│   └── package.json
├── backend/              # FastAPI application
│   ├── models/          # Data models
│   ├── routes/          # API endpoints
│   └── server_complete.py
└── README.md
```

### 🚀 Quick Start

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -r requirements_complete.txt
python server_complete.py
```

#### Frontend Setup
```bash
cd frontend
yarn install
yarn start
```

### 📚 Documentation

- **Full Setup Guide:** `README_COMPLETE.md`
- **Frontend Docs:** `frontend/README.md`
- **Backend Docs:** `backend/README.md`
- **Shopify Guide:** `SHOPIFY_STEP_BY_STEP_GUIDE.md`

### 🌐 Live Demo

- **React Prototype:** [View Demo](https://kidzo-new-store.preview.emergentagent.com)
- **Production Site:** [kidzo.club](https://kidzo.club)

### 📸 Screenshots

**Homepage:**
- Premium hero banner
- Category cards (Dogs/Kids)
- Featured products
- Trust badges
- Newsletter signup

**Product Pages:**
- Image gallery
- Benefits list
- FAQ accordion
- Reviews section
- Trust indicators

### 🎯 API Endpoints

- `GET /api/products` - List products
- `POST /api/orders` - Create order
- `POST /api/customers/newsletter/subscribe` - Newsletter
- Full API docs at `/docs` when backend is running

### 🔧 Environment Variables

**Backend (.env):**
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=kidzo_store
PORT=8001
```

**Frontend (.env):**
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

### 📄 License

MIT License - Free for commercial use

### 🤝 Contributing

Pull requests welcome! Please read contribution guidelines first.

### 📧 Contact

For questions or support, visit [kidzo.club](https://kidzo.club/pages/contact)

---

**Built with ❤️ for Kidzo - Because they're both family**
