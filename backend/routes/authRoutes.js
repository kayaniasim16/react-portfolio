const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const User = require('../models/User');

router.post('/signin', authController.signin);
router.get('/signout', authController.signout);
router.get('/me', authController.requireSignin, async (req, res) => {
  const user = await User.findById(req.auth._id).select('-hashed_password -salt');
  if (!user) return res.status(404).json({ error: 'User not found.' });
  res.json(user);
});

module.exports = router;
