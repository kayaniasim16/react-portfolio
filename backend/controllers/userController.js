const User = require('../models/User');

const create = async (req, res) => {
  try {
    const user = new User({ name: req.body.name, email: req.body.email, password: req.body.password, role: 'user' });
    await user.save();
    return res.status(201).json({
      message: 'User created successfully',
      user: { _id: user._id, name: user.name, email: user.email, role: user.role, created: user.created, updated: user.updated }
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const list = async (req, res) => {
  try {
    const users = await User.find().select('-hashed_password -salt');
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);
    if (!user) return res.status(400).json({ error: 'User not found' });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({ error: 'Could not retrieve user' });
  }
};

const read = (req, res) => {
  req.profile.hashed_password = undefined;
  req.profile.salt = undefined;
  return res.json(req.profile);
};

const update = async (req, res) => {
  try {
    const user = req.profile;
    if (req.body.password) user.password = req.body.password;
    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.email !== undefined) user.email = req.body.email;
    user.updated = Date.now();
    await user.save();
    user.hashed_password = undefined;
    user.salt = undefined;
    return res.json(user);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const user = req.profile;
    const deletedUser = await user.deleteOne();
    deletedUser.hashed_password = undefined;
    deletedUser.salt = undefined;
    return res.json({ message: 'User deleted successfully' });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ message: 'All users deleted', deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports = { create, list, userByID, read, update, remove, removeAll };
