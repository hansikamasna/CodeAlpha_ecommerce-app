const User = require('../models/User');

// @desc   Update profile
// @route  PUT /api/users/profile
exports.updateProfile = async (req, res) => {
  try {
    const { fullName, whatsapp } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { fullName, whatsapp },
      { new: true, runValidators: true }
    );
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Save/unsave item
// @route  POST /api/users/saved/:productId
exports.toggleSaved = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const productId = req.params.productId;
    const index = user.savedItems.indexOf(productId);

    if (index === -1) {
      user.savedItems.push(productId);
    } else {
      user.savedItems.splice(index, 1);
    }

    await user.save();
    const updated = await User.findById(req.user._id).populate('savedItems');
    res.json({ success: true, savedItems: updated.savedItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get all users (Admin)
// @route  GET /api/admin/users
exports.getAllUsers = async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, users, total });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
