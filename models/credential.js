const mongoose = require('mongoose');

const CredentialSchema = new mongoose.Schema({
  email: String,
  password: String,
  ip: String,
  userAgent: String,
  type: String, // 'player' or 'coins'
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Credential', CredentialSchema);
