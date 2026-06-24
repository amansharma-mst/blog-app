const User = require('../models/User');

// Get profile data of authenticated user
exports.getProfile = async (req, res, next) => {
  try {
    res.json({ user: req.user });
  } catch (error) {
    next(error);
  }
};

// Update profile data for authenticated user
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, profileImage } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = name || user.name;
    user.profileImage = profileImage !== undefined ? profileImage : user.profileImage;
    await user.save();

    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    next(error);
  }
};
