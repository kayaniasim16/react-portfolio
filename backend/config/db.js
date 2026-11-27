const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Add it to the .env file.');
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB database connected successfully');
};

module.exports = connectDB;
