// Fill these in once. They are public values, safe to commit to GitHub.
// This file is separate so that updating app.js never erases your settings.
window.CHATPRINTER = {
  endpoint: 'https://sgp.cloud.appwrite.io/v1',     // use YOUR region endpoint, e.g. https://sgp.cloud.appwrite.io/v1
  projectId: '6af9e75500246cec8feb',
  functionId: '6afa94030022a59e3ef1',
  supportEmail: 'Zeeshanplus7822@gmail.com',
  payNumber: '03094034322',
  whatsapp: '923094034322'
  // Optional: a different number per wallet
  // payNumbers: { JazzCash: '03xxxxxxxxx', Easypaisa: '03xxxxxxxxx', SadaPay: '03xxxxxxxxx' },
  // Optional: your own price per export credit. PKR must equal PRICE_PKR in appwrite/functions/api/src/main.js.
  // Other currencies are for the Paddle card checkout and must match the price you create there (PADDLE_PRICE_CREDIT) --
  // set these yourself, they are not enforced by the server (only the PKR amount is, for local wallet payments).
  // prices: { PKR:{paid:100}, USD:{paid:1.49}, EUR:{paid:1.49}, GBP:{paid:1.19}, SAR:{paid:5.99}, AED:{paid:5.99}, CNY:{paid:10}, INR:{paid:99} }
};
