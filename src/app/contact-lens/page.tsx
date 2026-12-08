"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, ShieldCheck, Filter } from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

// Product catalog specific to Contact Lens
const contactLensCatalog: Product[] = [
  {
    id: "contact-1",
    name: "Standard Hydrating Contact Lens (Monthly)",
    price: 1800,
    tag: "popular",
    image: "👁️",
    duration: "Monthly Disposable",
    desc: "Provides comfortable oxygen permeability and moisture retention. Suitable for extended computer use and dry environment protection.",
  },
  {
    id: "contact-2",
    name: "Premium Daily Soft Lenses (30 Pack)",
    price: 3200,
    tag: "premium",
    image: "👁️",
    duration: "Daily Disposable",
    desc: "Hygienic daily single-use lens with thin edges for seamless comfort. Zero maintenance needed.",
  },
  {
    id: "contact-3",
    name: "Cosmetic Color Contact Lenses (Yearly)",
    price: 2400,
    tag: "fashion",
    image: "👁️",
    duration: "Yearly Disposable",
    desc: "Enhance or change your natural eye color with FDA approved breathable soft hydrogel lenses. Available in gray, hazel, blue and brown.",
  },
  {
    id: "contact-4",
    name: "Multifocal Premium Lenses (6 Pack)",
    price: 4500,
    tag: "specialty",
    image: "👁️",
    duration: "Monthly Disposable",
    desc: "Specially engineered focal gradients to view near, intermediate, and distance objects perfectly.",
  },
];

export default function ContactLensPage() {
  const managedProducts = useStoreProducts("contactlens");
  const availableProducts = [...contactLensCatalog, ...managedProducts.filter((managed) => !contactLensCatalog.some((local) => local.id === managed.id))];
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
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Advanced Contact Lenses</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Contact Lens Catalog</h1>
        <p className="text-slate-500 max-w-2xl text-sm leading-relaxed">
          Discover breathable, FDA-approved, ultra-moisturizing contact lenses in Nepal. We stock single vision, multifocal, toric astigmatism, and high-fashion cosmetic color lenses from leading international brands.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
        <span className="text-xs font-extrabold uppercase text-slate-400 flex items-center space-x-1">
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
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-250 dark:hover:bg-slate-700"
              }`}
            >
              {duration}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 font-medium">No contact lenses found matching this duration.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="p-6 space-y-4">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-xl aspect-square flex items-center justify-center relative overflow-hidden group-hover:bg-slate-200 dark:group-hover:bg-slate-750 transition-colors">
                  <span className="text-8xl select-none group-hover:scale-110 transition-transform duration-300">
                    {prod.image}
                  </span>
                  {prod.tag && (
                    <span className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      {prod.tag}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-slate-900/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                    {prod.duration}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-lg text-slate-950 dark:text-slate-50 group-hover:text-blue-600 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {prod.desc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-gray-50 dark:border-slate-850 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Price</span>
                  <p className="font-extrabold text-blue-600 dark:text-blue-400 text-base">
                    रु {prod.price.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => addToCart(prod)}
                  className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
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
        <div className="border border-green-200 bg-green-50/40 dark:bg-green-950/10 dark:border-green-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
          <ShieldCheck className="w-6 h-6 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-green-800 dark:text-green-400 text-sm">FDA-Approved Polymers</h4>
            <p className="text-xs text-green-700 dark:text-slate-300 leading-relaxed">
              We stock only verified medical-grade soft lenses that maintain consistent oxygen circulation to protect cornea health.
            </p>
          </div>
        </div>
        <div className="border border-indigo-200 bg-indigo-50/40 dark:bg-indigo-950/10 dark:border-indigo-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
          <CheckCircle2 className="w-6 h-6 text-indigo-600 dark:text-indigo-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-indigo-800 dark:text-indigo-400 text-sm">Cleanliness Guide</h4>
            <p className="text-xs text-indigo-700 dark:text-slate-300 leading-relaxed">
              Wash and dry hands thoroughly before inserting lenses. Do not sleep in daily disposable contacts, and replace multipurpose solution regularly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
