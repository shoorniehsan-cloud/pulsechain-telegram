import dotenv from 'dotenv';
dotenv.config();

console.log("PRIVATE_KEY:", process.env.PRIVATE_KEY);
console.log("RPC_URL:", process.env.RPC_URL);
console.log("WSS_URL:", process.env.WSS_URL);
console.log("BOT_TOKEN:", process.env.BOT_TOKEN);
console.log("TARGET_ADDRESS:", process.env.TARGET_ADDRESS);
console.log("ROUTER_ADDRESS:", process.env.ROUTER_ADDRESS);
console.log("GAS_BOOST_PERCENT:", process.env.GAS_BOOST_PERCENT);
console.log("DRY_RUN:", process.env.DRY_RUN);
console.log("CHAT_ID:", process.env.CHAT_ID);
