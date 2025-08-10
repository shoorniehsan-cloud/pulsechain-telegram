import 'dotenv/config';
import { Telegraf } from 'telegraf';
import { ethers } from 'ethers';
import axios from 'axios';

// ✅ بررسی متغیرهای .env
const requiredVars = [
  'PRIVATE_KEY',
  'RPC_URL',
  'WSS_URL',
  'BOT_TOKEN',
  'TARGET_ADDRESS',
  'ROUTER_ADDRESS',
  'GAS_BOOST_PERCENT',
  'DRY_RUN',
  'CHAT_ID'
];
requiredVars.forEach(v => {
  if (!process.env[v]) {
    console.error(`❌ متغیر ${v} در .env یا Railway تعریف نشده`);
    process.exit(1);
  }
});

// 🎯 متغیرها
const {
  PRIVATE_KEY,
  RPC_URL,
  WSS_URL,
  BOT_TOKEN,
  TARGET_ADDRESS,
  ROUTER_ADDRESS,
  GAS_BOOST_PERCENT,
  DRY_RUN,
  CHAT_ID
} = process.env;

// 📡 اتصال به تلگرام
const bot = new Telegraf(BOT_TOKEN);

// 📡 اتصال به PulseChain
const provider = new ethers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// 🚀 ارسال پیام به تلگرام
async function sendTelegramMessage(msg) {
  try {
    await bot.telegram.sendMessage(CHAT_ID, msg);
    console.log(`📤 پیام ارسال شد: ${msg}`);
  } catch (err) {
    console.error('❌ خطا در ارسال پیام به تلگرام:', err.message);
  }
}

// 📡 تست اولیه
(async () => {
  await sendTelegramMessage('✅ ربات Railway با موفقیت اجرا شد!');
})();

// اینجا می‌تونی کد مانیتور تراکنش‌ها رو اضافه کنی
