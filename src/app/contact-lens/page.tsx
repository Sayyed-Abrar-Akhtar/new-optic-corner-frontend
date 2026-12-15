"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, ShieldCheck, Filter } from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

export default function ContactLensPage() {
  const managedProducts = useStoreProducts("contactlens");
  const availableProducts = managedProducts;
  const [filterDuration, setFilterDuration] = useState("All");

  const filteredProducts = availableProducts.filter((prod) => {
    if (filterDuration === "All") return true;
    return prod.duration === filterDuration;
  });

  const addToCart = (product: Product) => {
    try {
      const stored = localStorage.getItem("noc_cart");
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      const existingIndex = items.findIndex((item: CartItem) => item.id === product.id);

      if (existingIndex > -1) {
        items[existingIndex].quantity += 1;
      } else {
        items.push({ ...product, category: "contactlens", quantity: 1 });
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
          <span>Advanced Contact Lenses</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Contact Lens Catalog</h1>
        <p className="text-[var(--noc-muted)] max-w-2xl text-sm leading-relaxed">
          Discover breathable, FDA-approved, ultra-moisturizing contact lenses in Nepal. We stock single vision, multifocal, toric astigmatism, and high-fashion cosmetic color lenses from leading international brands.
        </p>
      </div>

      <div className="grid overflow-hidden rounded-[1.8rem] border border-[#E1E9E4] bg-[var(--noc-surface)] shadow-sm md:grid-cols-[1fr_0.85fr]">
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#278783]">New Optic Corner collection</p>
          <h2 className="mt-3 max-w-md text-2xl font-semibold tracking-tight text-[#15394A] sm:text-3xl">Contact lenses, made simple</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-[#718185]">Browse the collection, compare available styles and choose an option that suits your everyday needs.</p>
        </div>
        <img src="/images/category-contact-lens.svg" alt="Contact lens illustration" className="aspect-[16/9] h-full w-full bg-[#EAF1EE] object-cover md:aspect-auto" />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-4 bg-[var(--noc-surface)]  p-4 rounded-2xl border border-[var(--noc-border)]  shadow-sm">
        <span className="text-xs font-extrabold uppercase text-[var(--noc-muted)] flex items-center space-x-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter Disposable:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {["All", "Daily Disposable", "Monthly Disposable", "Yearly Disposable"].map((duration) => (
            <button
              key={duration}
              onClick={() => setFilterDuration(duration)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterDuration === duration
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-[var(--noc-surface-muted)]  text-[var(--noc-ink)]  hover:bg-slate-250 :bg-[var(--noc-brand)]"
              }`}
            >
              {duration}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-[var(--noc-surface)]  rounded-2xl border border-[var(--noc-border)]  shadow-sm">
          <p className="text-[var(--noc-muted)] font-medium">No contact lenses found matching this duration.</p>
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
                  <img src={prod.image && (prod.image.startsWith("http") || prod.image.startsWith("/")) ? prod.image : "/images/category-contact-lens.svg"} alt={prod.name} className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
                  {prod.tag && (
                    <span className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      {prod.tag}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-[var(--noc-brand)]/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                    {prod.duration}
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

      {/* Safety info cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-green-200 bg-green-50/40   p-6 rounded-2xl flex items-start space-x-3.5">
          <ShieldCheck className="w-6 h-6 text-green-600  shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-green-800  text-sm">FDA-Approved Polymers</h4>
            <p className="text-xs text-green-700  leading-relaxed">
              We stock only verified medical-grade soft lenses that maintain consistent oxygen circulation to protect cornea health.
            </p>
          </div>
        </div>
        <div className="border border-indigo-200 bg-indigo-50/40   p-6 rounded-2xl flex items-start space-x-3.5">
          <CheckCircle2 className="w-6 h-6 text-indigo-600  shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-indigo-800  text-sm">Cleanliness Guide</h4>
            <p className="text-xs text-indigo-700  leading-relaxed">
              Wash and dry hands thoroughly before inserting lenses. Do not sleep in daily disposable contacts, and replace multipurpose solution regularly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
