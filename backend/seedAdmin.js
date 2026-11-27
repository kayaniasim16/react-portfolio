require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function seedAdmin() {
  const { MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in the root .env file.');
  }
  if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters.');
  await mongoose.connect(MONGODB_URI);
  const email = ADMIN_EMAIL.toLowerCase().trim();
  let admin = await User.findOne({ email });
  if (admin) {
    admin.name = ADMIN_NAME || admin.name;
    admin.role = 'admin';
    admin.password = ADMIN_PASSWORD;
    admin.updated = new Date();
    await admin.save();
    console.log(`Updated administrator account: ${email}`);
  } else {
    admin = new User({ name: ADMIN_NAME || 'Portfolio Administrator', email, password: ADMIN_PASSWORD, role: 'admin' });
    await admin.save();
    console.log(`Created administrator account: ${email}`);
  }
  await mongoose.disconnect();
}

seedAdmin().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
