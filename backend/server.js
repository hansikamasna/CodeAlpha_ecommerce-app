const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', require('./routes/index'));

// Health check
app.get('/', (req, res) => res.json({ message: 'RidRip API is running 🖤' }));

// Seed admin on startup
const seedAdmin = async () => {
  const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (!existing) {
    await Admin.create({
      email: process.env.ADMIN_EMAIL || 'admin@ridrip.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      name: 'RidRip Admin',
    });
    console.log('✅ Admin account created');
  }
};

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  await seedAdmin();
});
