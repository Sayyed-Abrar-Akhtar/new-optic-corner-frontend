"use client";

import React from "react";
import { useStoreProducts } from "@/lib/use-store-products";
import { Sparkles, HelpCircle, ShieldCheck } from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

// Product catalog specific to Bluecut
const bluecutCatalog: Product[] = [
  {
    id: "bluecut-1",
    name: "Classic Bluecut Eyeglasses",
    price: 1250,
    tag: "popular",
    image: "💻",
    desc: "Blocks up to 99% of high-energy blue violet rays emitted by smartphones, laptops, and tablets. Reduces ocular strain completely.",
  },
  {
    id: "bluecut-2",
    name: "Premium Super-Hydrophobic Bluecut Lenses",
    price: 1950,
    tag: "premium",
    image: "💻",
    desc: "Premium bluecut protective lenses with super-hydrophobic, anti-dust, anti-scratch and anti-reflective double coat finishes.",
  },
  {
    id: "bluecut-3",
    name: "Photochromic Transition Bluecut Glasses",
    price: 2400,
    tag: "bestseller",
    image: "🕶️",
    desc: "A true hybrid. Remains completely clear indoors while blocking blue light, and transitions rapidly into a dark UV sunglass outdoors.",
  },
];

export default function BluecutPage() {
  const managedProducts = useStoreProducts("bluecut");
  const availableProducts = [...bluecutCatalog, ...managedProducts.filter((managed) => !bluecutCatalog.some((local) => local.id === managed.id))];
  const addToCart = (product: Product) => {
    try {
      const stored = localStorage.getItem("noc_cart");
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      const existingIndex = items.findIndex((item: CartItem) => item.id === product.id);

      if (existingIndex > -1) {
        items[existingIndex].quantity += 1;
      } else {
        items.push({ ...product, category: "bluecut", quantity: 1 });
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
          <span>Screen Protection Lenses</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Bluecut Anti-Radiation Lenses</h1>
        <p className="text-slate-500 max-w-2xl text-sm leading-relaxed">
          Shield your eyes from modern digital displays. Prolonged exposure to high energy blue light triggers macular fatigue, sleep disruption, and migraines. Our state of the art Bluecut lenses offer pure optical clarity and screen safety.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {availableProducts.map((prod) => (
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
                  Bluecut Shield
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

      {/* Info Guides */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-green-200 bg-green-50/40 dark:bg-green-950/10 dark:border-green-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
          <ShieldCheck className="w-6 h-6 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-green-800 dark:text-green-400 text-sm">Anti-Glare Protection</h4>
            <p className="text-xs text-green-700 dark:text-slate-300 leading-relaxed">
              Equipped with multiple anti-reflective (AR) coats to drastically minimize halo glare during night driving and intense office monitor work.
            </p>
          </div>
        </div>
        <div className="border border-blue-100 bg-blue-50/40 dark:bg-blue-950/10 dark:border-blue-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
          <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-blue-800 dark:text-blue-400 text-sm">How to customize prescription?</h4>
            <p className="text-xs text-blue-700 dark:text-slate-300 leading-relaxed">
              If you require a custom power prescription coupled with Bluecut filters, choose your preferred frame, add it to your shopping cart, and request &quot;Add Bluecut&quot; customization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
