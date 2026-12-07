type OrderAlert = {
  orderId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  itemCount: number;
  total: number;
};

/** Best-effort Telegram notification. Missing configuration disables the integration. */
export async function notifyAdminOfOrder(order: OrderAlert) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = [
    "🛍️ New order received — New Optic Corner",
    `Order: ${order.orderId}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    `Delivery: ${order.deliveryAddress}`,
    `Items: ${order.itemCount}`,
    `Subtotal: NPR ${order.total.toLocaleString("en-IN")}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      console.error("Telegram order notification failed with status:", response.status);
    }
  } catch (error) {
    console.error("Telegram order notification could not be delivered:", error);
  }
}

type CustomerReceipt = {
  email: string;
  customerName: string;
  orderId: string;
  total: number;
};

/** Sends a basic transactional receipt through Resend when configured. */
export async function sendCustomerOrderEmail(order: CustomerReceipt) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  if (!apiKey || !from) return;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [order.email],
        subject: `New Optic Corner order received — ${order.orderId}`,
        text: `Hello ${order.customerName},\n\nWe have received your order ${order.orderId}. Our team will contact you to confirm the details.\n\nOrder total: NPR ${order.total.toLocaleString("en-IN")}\n\nThank you for shopping with New Optic Corner.`,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("Customer order email failed with status:", response.status);
  } catch (error) {
    console.error("Customer order email could not be delivered:", error);
  }
}
