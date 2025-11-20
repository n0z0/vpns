// // modules/telegram.js
// import { getTelegramConfig } from "./config.js";

// export async function sendToTelegram(message) {
//   const { botToken, chatId } = await getTelegramConfig();
//   if (!botToken || !chatId) return console.warn("Missing Telegram config");

//   const text = encodeURIComponent(message);
//   fetch(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${text}&parse_mode=HTML`)
//     .then(res => res.json())
//     .then(data => console.log("Telegram response:", data))
//     .catch(err => console.error("Telegram error:", err));
// }

import { getTelegramConfig } from "./config.js";

export function sendToTelegram(message) {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) return console.warn("Missing Telegram config");

  const text = encodeURIComponent(message);
  fetch(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${text}&parse_mode=HTML`)
    .then(res => res.json())
    .then(data => console.log("Telegram response:", data))
    .catch(err => console.error("Telegram error:", err));
}