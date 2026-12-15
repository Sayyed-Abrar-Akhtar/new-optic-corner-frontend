"use client";

import React, { useState } from "react";
import { Sparkles, HelpCircle, Filter } from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

export default function SunglassesPage() {
  const managedProducts = useStoreProducts("sunglasses");
  const availableProducts = managedProducts;
  const [filterType, setFilterType] = useState("All");

  const filteredProducts = availableProducts.filter((prod) => {
    if (filterType === "All") return true;
    if (filterType === "Polarized") return prod.lensType?.toLowerCase().includes("polarized") ?? false;
    if (filterType === "UV400 Only") return prod.lensType === "UV400 Protected";
    return true;
  });

  const addToCart = (product: Product) => {
    try {
      const stored = localStorage.getItem("noc_cart");
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      const existingIndex = items.findIndex((item: CartItem) => item.id === product.id);

      if (existingIndex > -1) {
        items[existingIndex].quantity += 1;
      } else {
        items.push({ ...product, category: "sunglasses", quantity: 1 });
      }

      localStorage.setItem("noc_cart", JSON.stringify(items));
      window.dispatchEvent(new Event("noc-cart-updated"));
      alert(`${product.name} added to cart!`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Page Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 ">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Summer Collection 2026</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Sunglasses Catalog</h1>
        <p className="text-[var(--noc-muted)] max-w-2xl text-sm leading-relaxed">
          Shield your eyes with our certified UV400 & Polarized Sunglasses. Crafted directly from the factory overhead-free, we pass maximum discounts straight to you. Buy 2 get 1 free is applicable across all sunglasses items!
        </p>
      </div>

      <div className="grid overflow-hidden rounded-[1.8rem] border border-[#E1E9E4] bg-[var(--noc-surface)] shadow-sm md:grid-cols-[1fr_0.85fr]">
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#278783]">New Optic Corner collection</p>
          <h2 className="mt-3 max-w-md text-2xl font-semibold tracking-tight text-[#15394A] sm:text-3xl">Sunglasses for every day</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#718185]">Browse the collection, compare available styles and choose an option that suits your everyday needs.</p>
        </div>
        <img src="/images/category-sunglasses.svg" alt="Sunglasses collection" className="aspect-[16/9] h-full w-full bg-[#EAF1EE] object-cover md:aspect-auto" />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-4 bg-[var(--noc-surface)]  p-4 rounded-2xl border border-[var(--noc-border)]  shadow-sm">
        <span className="text-xs font-extrabold uppercase text-[var(--noc-muted)] flex items-center space-x-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter Lenses:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {["All", "Polarized", "UV400 Only"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterType === type
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-[var(--noc-surface-muted)]  text-[var(--noc-ink)]  hover:bg-slate-250 :bg-[var(--noc-brand)]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-[var(--noc-surface)]  rounded-2xl border border-[var(--noc-border)]  shadow-sm">
          <p className="text-[var(--noc-muted)] font-medium">No sunglasses found matching this filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-[var(--noc-surface)]  rounded-2xl border border-[var(--noc-border)]  overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="p-6 space-y-4">
                <div className="bg-[var(--noc-surface-muted)]  rounded-xl aspect-square flex items-center justify-center relative overflow-hidden group-hover:bg-[var(--noc-surface-muted)] :bg-slate-750 transition-colors">
                  <img src={prod.image && (prod.image.startsWith("http") || prod.image.startsWith("/")) ? prod.image : "/images/category-sunglasses.svg"} alt={prod.name} className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
                  {prod.tag && (
                    <span className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      {prod.tag}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-[var(--noc-brand)]/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                    {prod.lensType}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-lg text-[var(--noc-ink)]  group-hover:text-blue-600 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-[var(--noc-muted)] leading-relaxed line-clamp-2">
                    {prod.desc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-[var(--noc-border)]  flex items-center justify-between">
                <div>
                  <span className="text-xs text-[var(--noc-muted)] font-medium">Price</span>
                  <p className="font-extrabold text-blue-600  text-base">
                    रु {prod.price.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => addToCart(prod)}
                  className="bg-[var(--noc-brand)] hover:bg-[var(--noc-brand)]  :bg-[var(--noc-brand)] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info / FAQ Banner */}
      <div className="border border-blue-100 bg-blue-50/40   p-6 rounded-2xl flex items-start space-x-3.5">
        <HelpCircle className="w-6 h-6 text-blue-600  shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-blue-800  text-sm">Need help choosing lenses?</h4>
          <p className="text-xs text-blue-700  leading-relaxed">
            All sunglasses include standard UV protected lenses. If you require specialized prescription power sunglasses, add any sunglass frame to the cart and fill out your customizable power values or upload a picture during checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
