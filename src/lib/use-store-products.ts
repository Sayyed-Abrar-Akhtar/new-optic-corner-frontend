"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";

export function useStoreProducts(category: string) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;
    fetch(`/api/products?category=${encodeURIComponent(category)}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load managed products.");
        return response.json();
      })
      .then((data) => {
        if (active && Array.isArray(data.products)) setProducts(data.products);
      })
      .catch((error) => console.error("Managed products unavailable:", error));
    return () => { active = false; };
  }, [category]);

  return products;
}
