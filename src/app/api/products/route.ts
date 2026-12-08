import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";

const CATEGORIES = ["sunglasses", "powerglasses", "contactlens", "bluecut"] as const;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    if (category && !CATEGORIES.includes(category as typeof CATEGORIES[number])) {
      return NextResponse.json({ error: "Invalid product category." }, { status: 400 });
    }

    await connectToDatabase();
    const categoryFilter = category as typeof CATEGORIES[number] | null;
    const filter = categoryFilter ? { category: categoryFilter } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      products: products.map((product) => ({
        id: String(product._id),
        name: product.name,
        category: product.category,
        price: product.price,
        tag: product.tag,
        image: product.image,
        desc: product.desc,
        shape: product.shape,
        duration: product.duration,
        lensType: product.lensType,
      })),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("GET storefront products error:", error);
    return NextResponse.json({ error: "Unable to load products." }, { status: 503 });
  }
}
