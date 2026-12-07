import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { notifyAdminOfOrder, sendCustomerOrderEmail } from "@/lib/notifications";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const customerName = formData.get("customerName") as string;
    const customerPhone = formData.get("customerPhone") as string;
    const customerEmail = formData.get("customerEmail") as string;
    const deliveryAddress = formData.get("deliveryAddress") as string;
    const prescriptionMethod = formData.get("prescriptionMethod") as "upload" | "manual" | "none";
    const cartItemsRaw = formData.get("cartItems") as string;
    const additionalNotes = formData.get("additionalNotes") as string || "";

    if (!customerName || !customerPhone || !customerEmail || !deliveryAddress || !prescriptionMethod || !cartItemsRaw) {
      return NextResponse.json(
        { error: "Required fields are missing." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    const orderId = "NOC-" + randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase();
    let prescriptionPublicId: string | undefined;
    let prescriptionResourceType: string | undefined;
    let prescriptionFormat: string | undefined;

    // Process file upload if method is upload
    if (prescriptionMethod === "upload") {
      const file = formData.get("prescriptionFile") as File | null;
      if (!file) return NextResponse.json({ error: "Please attach your prescription file." }, { status: 400 });
      if (file) {
        // Validate size and mimetype
        const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "application/pdf"];
        if (!allowedTypes.includes(file.type)) {
          return NextResponse.json(
            { error: "Invalid file type. Only PNG, JPEG, and PDF files are allowed." },
            { status: 400 }
          );
        }

        // 10MB max limit
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: "File too large. Maximum size is 10MB." },
            { status: 400 }
          );
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Upload prescription image to Cloudinary securely
        const uploadResult = await uploadToCloudinary(buffer, "new-optic-corner-prescriptions", { access: "authenticated" });
        prescriptionPublicId = uploadResult.public_id;
        prescriptionResourceType = uploadResult.resource_type;
        prescriptionFormat = file.type === "application/pdf" ? "pdf" : file.type === "image/png" ? "png" : "jpg";
        console.log(`Saved private prescription asset for order ${orderId}.`);
      }
    }

    // Process manual coordinate parameters
    let parsedManualValues = undefined;
    if (prescriptionMethod === "manual") {
      const manualValuesRaw = formData.get("manualValues") as string;
      if (manualValuesRaw) {
        parsedManualValues = JSON.parse(manualValuesRaw);
      }
    }

    const cartItems = JSON.parse(cartItemsRaw);
    if (!Array.isArray(cartItems) || cartItems.length === 0 || cartItems.length > 30) {
      return NextResponse.json({ error: "Your cart is empty or invalid." }, { status: 400 });
    }
    const validCart = cartItems.every((item) =>
      item &&
      typeof item.id === "string" && item.id.length <= 128 &&
      typeof item.name === "string" && item.name.trim().length > 0 && item.name.length <= 160 &&
      Number.isFinite(Number(item.price)) && Number(item.price) > 0 &&
      Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0 && Number(item.quantity) <= 20
    );
    if (!validCart || !["upload", "manual", "none"].includes(prescriptionMethod)) {
      return NextResponse.json({ error: "One or more order items are invalid." }, { status: 400 });
    }
    if (additionalNotes.length > 1000) {
      return NextResponse.json({ error: "Additional notes are too long." }, { status: 400 });
    }

    // An order is successful only after MongoDB confirms persistence.
    await connectToDatabase();
    const savedOrder = await Order.create({
      orderId,
      customerName,
      customerPhone,
      customerEmail: customerEmail || undefined,
      deliveryAddress,
      prescriptionMethod,
      prescriptionPublicId,
      prescriptionResourceType,
      prescriptionFormat,
      manualValues: parsedManualValues,
      cartItems,
      additionalNotes,
      status: "pending",
    });
    console.log(`Successfully stored order ${orderId} in MongoDB database!`);

    // Best-effort alert; a notification outage must not undo an order.
    const orderTotal = cartItems.reduce((sum: number, item: { price?: number; quantity?: number }) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
    await Promise.all([
      notifyAdminOfOrder({
        orderId, customerName, customerPhone, deliveryAddress,
        itemCount: cartItems.reduce((sum: number, item: { quantity?: number }) => sum + (Number(item.quantity) || 1), 0),
        total: orderTotal,
      }),
      sendCustomerOrderEmail({ email: customerEmail, customerName, orderId, total: orderTotal }),
    ]);

    // Order receipt diagnostics
    console.log("=== NEW OPTIC CORNER ORDER RECEIVED ===");
    console.log(`Order ID: ${orderId}`);
    console.log(`Customer: ${customerName} (${customerPhone})`);
    console.log(`Delivery Address: ${deliveryAddress}`);
    console.log(`Prescription Method: ${prescriptionMethod}`);
    if (prescriptionPublicId) console.log("Prescription stored as an authenticated Cloudinary asset.");
    if (parsedManualValues) console.log("Manual Power values:", parsedManualValues);
    console.log("Items Ordered:", cartItems);
    console.log(`Additional notes: ${additionalNotes}`);
    console.log("======================================");

    return NextResponse.json({
      success: true,
      orderId: savedOrder.orderId,
      message: "Order with custom prescription processed successfully!",
    });
  } catch (error) {
    console.error("Error in prescription processing backend api:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
