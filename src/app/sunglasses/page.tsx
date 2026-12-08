"use client";

import React, { useState } from "react";
import { Sparkles, HelpCircle, Filter } from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

// Product catalog specific to Sunglasses
const sunglassesCatalog: Product[] = [
  {
    id: "sunglasses-1",
    name: "Classic Sunglasses",
    price: 850,
    tag: "newin",
    image: "🕶️",
    desc: "UV protected premium finish black aviators with durable metallic frame.",
    lensType: "UV400 Protected",
  },
  {
    id: "sunglasses-2",
    name: "Fancy Sunglasses",
    price: 975,
    tag: "hot",
    image: "🕶️",
    desc: "Stylish oversized design, perfect for bright sunny days and fashion statements.",
    lensType: "Polarized Lenses",
  },
  {
    id: "sunglasses-3",
    name: "Latest Fancy Sunglasses",
    price: 775,
    tag: "newin",
    image: "🕶️",
    desc: "Fashionable unisex look, sleek ultra-light standard frame.",
    lensType: "UV400 Protected",
  },
  {
    id: "sunglasses-4",
    name: "Retro Wayfarer Sunglasses",
    price: 1150,
    tag: "popular",
    image: "🕶️",
    desc: "Classic horn-rimmed layout with rich acetate material.",
    lensType: "Polarized Lenses",
  },
  {
    id: "sunglasses-5",
    name: "Titanium Sport Sunglasses",
    price: 1450,
    tag: "premium",
    image: "🕶️",
    desc: "Ultra durable flexible sunglasses ideal for outdoor biking and running.",
    lensType: "Polarized UV400",
  },
  {
    id: "sunglasses-6",
    name: "Hexagonal Geometric Sunglasses",
    price: 990,
    tag: "newin",
    image: "🕶️",
    desc: "Unique geometric thin metallic profile with gradient lenses.",
    lensType: "UV400 Gradient",
  },
];

export default function SunglassesPage() {
  const managedProducts = useStoreProducts("sunglasses");
  const availableProducts = [...sunglassesCatalog, ...managedProducts.filter((managed) => !sunglassesCatalog.some((local) => local.id === managed.id))];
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
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Summer Collection 2026</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Sunglasses Catalog</h1>
        <p className="text-slate-500 max-w-2xl text-sm leading-relaxed">
          Shield your eyes with our certified UV400 & Polarized Sunglasses. Crafted directly from the factory overhead-free, we pass maximum discounts straight to you. Buy 2 get 1 free is applicable across all sunglasses items!
        </p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
        <span className="text-xs font-extrabold uppercase text-slate-400 flex items-center space-x-1">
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
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-250 dark:hover:bg-slate-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 font-medium">No sunglasses found matching this filter.</p>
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
                    {prod.lensType}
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

      {/* Info / FAQ Banner */}
      <div className="border border-blue-100 bg-blue-50/40 dark:bg-blue-950/15 dark:border-blue-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
        <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-blue-800 dark:text-blue-400 text-sm">Need help choosing lenses?</h4>
          <p className="text-xs text-blue-700 dark:text-slate-300 leading-relaxed">
            All sunglasses include standard UV protected lenses. If you require specialized prescription power sunglasses, add any sunglass frame to the cart and fill out your customizable power values or upload a picture during checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
