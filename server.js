require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./backend/config/db');

const contactRoutes = require('./backend/routes/contactRoutes');
const projectRoutes = require('./backend/routes/projectRoutes');
const qualificationRoutes = require('./backend/routes/qualificationRoutes');
const userRoutes = require('./backend/routes/userRoutes');
const authRoutes = require('./backend/routes/authRoutes');

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing. Add it to the root .env file before starting the server.');
}

const app = express();

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((origin) => origin.trim());
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by CORS'));
} }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('Welcome to my Portfolio API.');
});

app.use('/api/contacts', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/qualifications', qualificationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ error: err.name + ': ' + err.message });
  }
  if (err) {
    console.log(err);
    return res.status(400).json({ error: err.name + ': ' + err.message });
  }
  next();
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch((error) => {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  });

module.exports = app;
