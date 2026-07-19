const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

// @desc   Get dashboard stats
// @route  GET /api/admin/dashboard
exports.getDashboard = async (req, res) => {
  try {
    const [totalProducts, totalOrders, totalUsers, outOfStock, recentOrders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments(),
      Product.countDocuments({ availability: 'Out Of Stock' }),
      Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'fullName email'),
    ]);

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      stats: { totalProducts, totalOrders, totalUsers, outOfStock },
      recentOrders,
      ordersByStatus,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
