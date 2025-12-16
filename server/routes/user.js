const express = require('express');
const User = require('../models/User');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

// Get current user profile
router.get('/me', protect, async (req, res) => {
  const user = await User.findById(req.user.userId).select('-password');
  res.json(user);
});

// Update profile
router.put('/me', protect, async (req, res) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.user.userId, updates, { new: true }).select('-password');
  res.json(user);
});

// Search/filter users
router.get('/', protect, async (req, res) => {
  const { skill, interest } = req.query;
  const query = {};
  if (skill) query.skills = skill;
  if (interest) query.interests = interest;
  const users = await User.find(query).select('-password');
  res.json(users);
});

module.exports = router;
