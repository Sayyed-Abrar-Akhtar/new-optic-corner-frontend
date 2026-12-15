import { NextResponse } from "next/server";

const BACKEND_API_URL = (
  process.env.BACKEND_API_URL || "https://admin.newopticcorner.com.np"
).replace(/\/$/, "");

const CATEGORIES = ["sunglasses", "powerglasses", "contactlens", "bluecut"] as const;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  if (category && !CATEGORIES.includes(category as typeof CATEGORIES[number])) {
    return NextResponse.json({ error: "Invalid product category." }, { status: 400 });
  }

  const backendUrl = new URL("/api/products", BACKEND_API_URL);
  if (category) backendUrl.searchParams.set("category", category);

  try {
    const response = await fetch(backendUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok || !data || !Array.isArray(data.products)) {
      console.error("Product service returned an invalid response:", response.status);
      return NextResponse.json(
        { error: "The product catalogue is temporarily unavailable." },
        { status: response.status >= 400 && response.status < 500 ? response.status : 503 }
      );
    }

    return NextResponse.json(
      { products: data.products },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Unable to reach product service:", error);
    return NextResponse.json(
      { error: "The product catalogue is temporarily unavailable." },
      { status: 503 }
    );
  }
}
