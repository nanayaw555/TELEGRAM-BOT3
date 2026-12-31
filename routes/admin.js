const express = require('express');
const router = express.Router();
const AdminJS = require('adminjs');
const AdminJSMongoose = require('@adminjs/mongoose');
const session = require('express-session');
const Player = require('../models/Player');
require('dotenv').config();

AdminJS.registerAdapter(AdminJSMongoose);

const admin = new AdminJS({
  databases: [],
  resources: [Player],
  rootPath: '/admin',
  branding: {
    companyName: 'eFootball Free Admin',
    logo: false,
    theme: { colors: { primary100: '#000', primary80: '#333', primary60: '#666' } }
  }
});

router.use(session({
  secret: process.env.ADMIN_SECRET_KEY,
  resave: false,
  saveUninitialized: true,
}));

const loginRouter = AdminJS.buildAuthenticatedRouter(admin, {
  authenticate: async (email, password) => {
    if (password === process.env.ADMIN_SECRET_KEY) {
      return { email };
    }
    return null;
  },
  cookiePassword: process.env.ADMIN_SECRET_KEY
});

router.use(admin.router);
router.use(loginRouter);

module.exports = router;
