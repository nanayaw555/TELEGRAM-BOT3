require('dotenv').config();
const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const path = require('path');
const adminRouter = require('./routes/admin');
const publicRouter = require('./routes/public');

const app = express();

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('🔥 MongoDB Atlas Connected'))
  .catch(err => console.error('💀 DB Connection Failed:', err));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session
app.use(session({
  secret: 'darkweb666',
  resave: false,
  saveUninitialized: false,
}));

// Routes
app.use('/', publicRouter);
app.use('/admin', adminRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Phishing Empire Live on Render: http://localhost:${PORT}`);
});