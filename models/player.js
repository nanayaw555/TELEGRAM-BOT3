const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  position: String,
  nation: String,
  club: String,
  imageUrl: String,
  published: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Player', PlayerSchema);
