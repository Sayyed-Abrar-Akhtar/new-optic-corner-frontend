type OrderAlert = {
  orderId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  itemCount: number;
  total: number;
};

type OrderReceipt = OrderAlert & {
  customerEmail: string;
  items: Array<{ name: string; quantity: number; price: number }>;
};

/** Best-effort Telegram notification. Missing configuration disables the integration. */
export async function notifyAdminOfOrder(order: OrderAlert) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const message = [
    "🛍️ New order received — New Optic Corner",
    `Order: ${order.orderId}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    `Delivery: ${order.deliveryAddress}`,
    `Items: ${order.itemCount}`,
    `Cart subtotal: NPR ${order.total.toLocaleString("en-IN")}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("Telegram order notification failed:", response.status);
  } catch (error) {
    console.error("Telegram order notification could not be delivered:", error);
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] || char);
}

/** Optional Resend receipt email. Configure a verified sender and API key to enable. */
export async function sendOrderConfirmationEmail(order: OrderReceipt) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  if (!apiKey || !from || !order.customerEmail) return;

  const rows = order.items.map((item) =>
    `<tr><td style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(item.name)} × ${item.quantity}</td><td style="padding:8px;text-align:right;border-bottom:1px solid #eee">NPR ${(item.price * item.quantity).toLocaleString("en-IN")}</td></tr>`
  ).join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [order.customerEmail],
        subject: `Order received — ${order.orderId} | New Optic Corner`,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172033"><h2>Thank you for your order, ${escapeHtml(order.customerName)}.</h2><p>We have received your order request. Our team will review it and contact you if any clarification is needed.</p><p><strong>Order reference:</strong> ${escapeHtml(order.orderId)}</p><table style="width:100%;border-collapse:collapse">${rows}</table><p><strong>Cart subtotal:</strong> NPR ${order.total.toLocaleString("en-IN")}</p><p><strong>Delivery address:</strong> ${escapeHtml(order.deliveryAddress)}</p><p>We will contact you at ${escapeHtml(order.customerPhone)} regarding confirmation and delivery.</p><p>New Optic Corner</p></div>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("Order confirmation email failed:", response.status, await response.text());
  } catch (error) {
    console.error("Order confirmation email could not be delivered:", error);
  }
}

/** Backward-compatible receipt helper used by the checkout handler. */
export async function sendCustomerOrderEmail(input: { email: string; customerName: string; orderId: string; total: number }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  if (!apiKey || !from || !input.email) return;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [input.email],
        subject: `Order received — ${input.orderId} | New Optic Corner`,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172033"><h2>Thank you for your order, ${escapeHtml(input.customerName)}.</h2><p>We have received your order request and will contact you to confirm it.</p><p><strong>Order reference:</strong> ${escapeHtml(input.orderId)}</p><p><strong>Cart subtotal:</strong> NPR ${input.total.toLocaleString("en-IN")}</p><p>New Optic Corner</p></div>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("Order confirmation email failed:", response.status, await response.text());
  } catch (error) {
    console.error("Order confirmation email could not be delivered:", error);
  }
}
