const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary');

// @desc   Get all products with filters
// @route  GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { category, availability, size, sort, search, page = 1, limit = 12 } = req.query;

    let query = {};

    if (category) query.category = category;
    if (availability) query.availability = availability;
    if (size) query.size = size;
    if (search) query.$text = { $search: search };

    let sortObj = { createdAt: -1 };
    if (sort === 'price_asc') sortObj = { price: 1 };
    if (sort === 'price_desc') sortObj = { price: -1 };
    if (sort === 'newest') sortObj = { createdAt: -1 };

    const skip = (page - 1) * limit;
    const total = await Product.countDocuments(query);
    const products = await Product.find(query).sort(sortObj).skip(skip).limit(Number(limit));

    res.json({
      success: true,
      products,
      total,
      pages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get single product
// @route  GET /api/products/:id
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });

    // Get similar products (same category, exclude current)
    const similar = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      availability: { $ne: 'Sold' },
    }).limit(4);

    res.json({ success: true, product, similar });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get featured products
// @route  GET /api/products/featured
exports.getFeatured = async (req, res) => {
  try {
    const featured = await Product.find({ isFeatured: true, availability: { $ne: 'Sold' } }).limit(8);
    res.json({ success: true, products: featured });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get new arrivals
// @route  GET /api/products/new-arrivals
exports.getNewArrivals = async (req, res) => {
  try {
    const arrivals = await Product.find({ isNewArrival: true, availability: { $ne: 'Sold' } })
      .sort({ createdAt: -1 })
      .limit(8);
    res.json({ success: true, products: arrivals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Create product (Admin)
// @route  POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, category, size, condition, brand, availability, isFeatured, isNewArrival } = req.body;

    const images = req.files
      ? req.files.map((file) => ({ url: file.path, public_id: file.filename }))
      : [];

    const product = await Product.create({
      name, price, description, category, size, condition, brand,
      availability, isFeatured, isNewArrival, images,
    });

    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Update product (Admin)
// @route  PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Delete product (Admin)
// @route  DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });

    // Delete images from Cloudinary
    for (const img of product.images) {
      if (img.public_id) {
        await cloudinary.uploader.destroy(img.public_id);
      }
    }

    await product.deleteOne();
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
