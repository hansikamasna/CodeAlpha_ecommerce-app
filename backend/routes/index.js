const express = require('express');
const router = express.Router();

const { register, login, adminLogin, getMe } = require('../controllers/authController');
const { getProducts, getProduct, getFeatured, getNewArrivals, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { createOrder, getMyOrders, getOrder, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { updateProfile, toggleSaved, getAllUsers } = require('../controllers/userController');
const { getDashboard } = require('../controllers/adminController');
const { protect, adminProtect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

// ===== AUTH =====
router.post('/auth/register', register);
router.post('/auth/login', login);
router.post('/auth/admin/login', adminLogin);
router.get('/auth/me', protect, getMe);

// ===== PRODUCTS =====
router.get('/products/featured', getFeatured);
router.get('/products/new-arrivals', getNewArrivals);
router.get('/products', getProducts);
router.get('/products/:id', getProduct);

// Admin product routes
router.post('/products', adminProtect, upload.array('images', 5), createProduct);
router.put('/products/:id', adminProtect, updateProduct);
router.delete('/products/:id', adminProtect, deleteProduct);

// ===== ORDERS =====
router.post('/orders', protect, createOrder);
router.get('/orders/my', protect, getMyOrders);
router.get('/orders/:id', protect, getOrder);

// ===== USERS =====
router.put('/users/profile', protect, updateProfile);
router.post('/users/saved/:productId', protect, toggleSaved);

// ===== ADMIN =====
router.get('/admin/dashboard', adminProtect, getDashboard);
router.get('/admin/orders', adminProtect, getAllOrders);
router.put('/admin/orders/:id', adminProtect, updateOrderStatus);
router.get('/admin/users', adminProtect, getAllUsers);

module.exports = router;
