const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { expressjwt } = require('express-jwt');

const signin = async (req, res) => {
  try {
    const user = await User.findOne({ email: String(req.body.email || '').toLowerCase() });
    if (!user || !user.authenticate(req.body.password)) {
      return res.status(401).json({ error: 'Email or password is incorrect.' });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: 'JWT_SECRET is not configured.' });
    }
    const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET, {
      algorithm: 'HS256', expiresIn: '8h'
    });
    return res.json({
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    return res.status(500).json({ error: 'Could not sign in.' });
  }
};

const signout = (req, res) => res.status(200).json({ message: 'Signed out successfully.' });

const requireSignin = expressjwt({
  secret: () => process.env.JWT_SECRET,
  algorithms: ['HS256'],
  requestProperty: 'auth'
});

const adminOnly = async (req, res, next) => {
  try {
    const user = await User.findById(req.auth && req.auth._id);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Administrator access is required.' });
    }
    req.currentUser = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unable to verify account permissions.' });
  }
};

const hasAuthorization = (req, res, next) => {
  if (!req.profile || !req.auth || req.profile._id.toString() !== req.auth._id.toString()) {
    return res.status(403).json({ error: 'User is not authorized.' });
  }
  next();
};

module.exports = { signin, signout, requireSignin, adminOnly, hasAuthorization };
