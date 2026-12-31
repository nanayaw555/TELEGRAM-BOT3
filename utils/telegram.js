const request = require('request');
require('dotenv').config();

exports.sendToTelegram = (msg) => {
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  const data = {
    chat_id: process.env.TELEGRAM_CHAT_ID,
    text: msg,
    parse_mode: 'HTML'
  };
  request.post(url, { form: data });
};
