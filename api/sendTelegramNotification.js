
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, phone, amount, period } = req.body || {};

  if (!name || !phone || !amount || !period) {
    return res.status(400).json({
      error: "Please provide all application details."
    });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      error: "Notification configuration missing."
    });
  }

  const message =
    `New FBC Loans Application\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Amount: ${amount}\n` +
    `Repayment period: ${period}\n` +
    `Status: Pending review`;

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message
      })
    }
  );

  if (!response.ok) {
    return res.status(502).json({
      error: "Telegram notification failed."
    });
  }

  return res.status(200).json({ success: true });
}
