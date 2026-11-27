const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  firstname: { type: String, required: true, trim: true },
  lastname: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  contactNumber: { type: String, trim: true, default: '' },
  message: { type: String, trim: true, default: '' }
});

module.exports = mongoose.model('Contact', contactSchema);
