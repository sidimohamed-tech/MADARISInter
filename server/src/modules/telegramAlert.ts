import fetch from "node-fetch";

export async function sendTelegramAlert(product: {
  code: string;
  designation: string;
  stock: number;
}) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    throw new Error(
      "Telegram bot token or chat ID not set in environment variables.",
    );
  }
  const message = `⚠️ Stock faible pour ${product.designation} (code: ${product.code}) : ${product.stock}`;
  const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(
    message,
  )}`;
  await fetch(url);
}
