"use client";

import React, { useState } from "react";
import { Sparkles, ShieldAlert, Filter } from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

// Product catalog specific to Power Glasses
const powerGlassesCatalog: Product[] = [
  {
    id: "power-1",
    name: "Classic Acetate Frame",
    price: 850,
    tag: "newin",
    image: "👓",
    shape: "Rectangle",
    desc: "Sturdy acetate polymer structure. Lightweight construction suitable for everyday prescription lenses.",
  },
  {
    id: "power-2",
    name: "Retro Circular Frame",
    price: 950,
    tag: "popular",
    image: "👓",
    shape: "Round Eye",
    desc: "Elegant round wireframe aesthetic providing a vintage intellectual profile.",
  },
  {
    id: "power-3",
    name: "Unisex Wayfarer Frame",
    price: 890,
    tag: "newin",
    image: "👓",
    shape: "Wayfarer",
    desc: "Thick retro rims with sturdy hinges, universally fits most face structures beautifully.",
  },
  {
    id: "power-4",
    name: "Modern Cat-Eye Frame",
    price: 1100,
    tag: "premium",
    image: "👓",
    shape: "Cat Eye",
    desc: "Fashionable flared temples adding a chic, confident look to your style.",
  },
  {
    id: "power-5",
    name: "Classic Oval Steel Frame",
    price: 790,
    tag: "budget",
    image: "👓",
    shape: "Oval",
    desc: "Lightweight, simple and elegant oval steel borders. Gentle silicone nose pads included.",
  },
  {
    id: "power-6",
    name: "Clubmaster Dual Tone Frame",
    price: 1250,
    tag: "hot",
    image: "👓",
    shape: "Clubmaster",
    desc: "Statement browline design combining premium acetate and steel for optimal sturdiness.",
  },
];

export default function PowerGlassesPage() {
  const managedProducts = useStoreProducts("powerglasses");
  const availableProducts = [...powerGlassesCatalog, ...managedProducts.filter((managed) => !powerGlassesCatalog.some((local) => local.id === managed.id))];
  const [filterShape, setFilterShape] = useState("All");

  const filteredProducts = availableProducts.filter((prod) => {
    if (filterShape === "All") return true;
    return prod.shape === filterShape;
  });

  const addToCart = (product: Product) => {
    try {
      const stored = localStorage.getItem("noc_cart");
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      const existingIndex = items.findIndex((item: CartItem) => item.id === product.id);

      if (existingIndex > -1) {
        items[existingIndex].quantity += 1;
      } else {
        items.push({ ...product, category: "powerglasses", quantity: 1 });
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
          <span>Professional Optic Solutions</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Prescription Power Frames</h1>
        <p className="text-slate-500 max-w-2xl text-sm leading-relaxed">
          Order premium prescription spectacles online. Choose from 100+ high-quality frame shapes crafted directly from the factory without middlemen markups. Standard single vision lenses are included for free!
        </p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
        <span className="text-xs font-extrabold uppercase text-slate-400 flex items-center space-x-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter Shape:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {["All", "Rectangle", "Round Eye", "Wayfarer", "Cat Eye", "Oval", "Clubmaster"].map((shape) => (
            <button
              key={shape}
              onClick={() => setFilterShape(shape)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterShape === shape
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-250 dark:hover:bg-slate-700"
              }`}
            >
              {shape}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 font-medium">No power glasses found matching this shape.</p>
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
                    <span className="absolute top-3 left-3 bg-blue-600 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      {prod.tag}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-slate-900/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                    {prod.shape}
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

      {/* Warning Alert banner */}
      <div className="border border-amber-200 bg-amber-50/40 dark:bg-amber-950/10 dark:border-amber-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
        <ShieldAlert className="w-6 h-6 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-amber-800 dark:text-amber-400 text-sm">Doctor Prescription Recommended</h4>
          <p className="text-xs text-amber-700 dark:text-slate-300 leading-relaxed">
            Please make sure you have your current prescription values (SPH, CYL, AXIS, ADD, PD) ready. You will have the opportunity to input prescription values or upload a photo of your prescription slip in the cart before finalizing checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
