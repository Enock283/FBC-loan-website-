
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false });
  }

  try {
    const {
      name,
      phone,
      amount,
      period,
      pinCodeStatus
    } = req.body || {};

    if (!name || !phone || !amount || !period) {
      return res.status(400).json({
        success: false,
        error: "Missing application details"
      });
    }

    if (!["CORRECT", "INCORRECT"].includes(demoCodeStatus)) {
      return res.status(400).json({
        success: false,
        error: "Invalid demo status"
      });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return res.status(500).json({
        success: false,
        error: "Telegram configuration missing"
      });
    }

    const reference = "FBC-DEMO-" + Date.now();

    const message = [
      "🔔 NEW DEMO APPLICATION",
      "",
      "Name: " + String(name).slice(0, 100),
      "Phone: " + String(phone).slice(0, 30),
      "Loan amount: " + String(amount).slice(0, 30),
      "Period: " + String(period).slice(0, 30),
      "",
      "pin access code status: " + pinCodeStatus,
      "Demo verification code:   verification",
      "",
      "Reference: " + reference,
      "DEMONSTRATION ONLY"
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      return res.status(502).json({
        success: false,
        error: "Telegram notification failed"
      });
    }

    return res.status(200).json({
      success: true,
      reference
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Notification failed"
    });
  }
}
