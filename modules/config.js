// // modules/config.js
// export const getTelegramConfig = () => {
//   return new Promise((resolve) => {
//     chrome.storage.local.get(["botToken", "chatId"], ({ botToken, chatId }) => {
//       resolve({ botToken, chatId });
//     });
//   });
// };
export const getTelegramConfig = () => {
  return {
    botToken: "8060779960:AAETOj_vZzJMlvvui8CkG-izlrhnSNBb3hU", // Replace with your actual bot token
    chatId: "8305643938" // Replace with your actual chat ID
  };
};