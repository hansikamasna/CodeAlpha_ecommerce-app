# RIDRIP — est. thrift. repeat.

A full-stack e-commerce thrift store built with React + Vite, Node.js + Express, and MongoDB Atlas.

---

## 📁 Project Structure

```
ridrip/
├── backend/          # Node.js + Express API
│   ├── config/       # DB + Cloudinary config
│   ├── controllers/  # Route logic
│   ├── middleware/   # JWT auth
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API routes
│   └── server.js
│
└── frontend/         # React + Vite
    └── src/
        ├── components/
        │   ├── admin/    # Admin layout
        │   ├── layout/   # Navbar, Footer
        │   ├── product/  # ProductCard
        │   └── ui/       # SplashScreen
        ├── context/      # Auth, Cart contexts
        ├── pages/        # All pages
        │   └── admin/    # Admin pages
        └── utils/        # Axios instance
```

---

## 🚀 Setup Instructions

### 1. Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

---

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/ridrip
JWT_SECRET=any_long_random_string_here
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ADMIN_EMAIL=admin@ridrip.com
ADMIN_PASSWORD=Admin@123

WHATSAPP_NUMBER=919999999999
```

```bash
npm run dev
# Server runs at http://localhost:5000
# Admin account auto-created on first start
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
VITE_WHATSAPP_NUMBER=919999999999
```

```bash
npm run dev
# App runs at http://localhost:5173
```

---

## 🔗 Key URLs

| Route | Description |
|-------|-------------|
| `http://localhost:5173` | Main website |
| `http://localhost:5173/admin/login` | Admin panel login |
| `http://localhost:5000/api` | Backend API |

---

## 🔐 Default Admin Credentials

```
Email:    admin@ridrip.com
Password: Admin@123
```
Change these in your `.env` before going live!

---

## 📱 Features

### User-Facing
- ✅ Splash screen with logo
- ✅ Home page (hero, new arrivals, categories, featured, why us, testimonials)
- ✅ Shop with filters (category, size, availability, sort, search)
- ✅ Product detail with image gallery + similar products
- ✅ Cart (add/remove/quantity)
- ✅ Checkout form → saves to MongoDB
- ✅ Order success + WhatsApp confirmation button
- ✅ Auth (signup, login, JWT)
- ✅ User profile + order history
- ✅ Save/wishlist items

### Admin Panel (`/admin/...`)
- ✅ Dashboard with stats
- ✅ Add / Edit / Delete products with Cloudinary image upload
- ✅ Manage order statuses
- ✅ Search + filter orders
- ✅ View + search users

---

## 🎨 Add Your Logo

Place your `RIDRIP__2_.png` logo file at:
```
frontend/public/ridrip-logo.png
```

The splash screen and navbar will automatically use it.

---

## 🌐 Deploy

**Backend** → Render.com (free tier)
1. Connect GitHub repo
2. Set root to `/backend`
3. Add all env variables in Render dashboard
4. Build command: `npm install` | Start: `npm start`

**Frontend** → Vercel (free tier)
1. Connect GitHub repo
2. Set root to `/frontend`
3. Add env: `VITE_WHATSAPP_NUMBER`
4. Update `vite.config.js` proxy to point to your Render backend URL

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT |
| Images | Cloudinary |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Fonts | Playfair Display + Inter |
