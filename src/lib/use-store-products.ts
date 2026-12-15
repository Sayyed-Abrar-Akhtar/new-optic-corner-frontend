"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";

export function useStoreProducts(category = "") {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const query = category ? `?category=${encodeURIComponent(category)}` : "";
        const response = await fetch(`/api/products${query}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load products from the product service.");
        }

        const data: { products?: Product[] } = await response.json();
        setProducts(Array.isArray(data.products) ? data.products : []);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Managed products unavailable:", error);
          setProducts([]);
        }
      }
    }

    void loadProducts();
    return () => controller.abort();
  }, [category]);

  return products;
}
