import 'dotenv/config';
import axios from 'axios';

const botToken = process.env.BOT_TOKEN;
const chatId = process.env.CHAT_ID;

if (!botToken || !chatId) {
    console.error("❌ BOT_TOKEN یا CHAT_ID در .env پیدا نشد");
    process.exit(1);
}

const sendMessage = async (text) => {
    try {
        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const res = await axios.post(url, {
            chat_id: chatId,
            text,
            parse_mode: "HTML"
        });
        console.log("✅ پیام ارسال شد:", res.data);
    } catch (error) {
        console.error("❌ خطا در ارسال پیام:", error.response?.data || error.message);
    }
};

sendMessage("📢 تست ارسال پیام مستقیم از Node.js");
