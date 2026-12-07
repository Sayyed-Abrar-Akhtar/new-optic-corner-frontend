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
