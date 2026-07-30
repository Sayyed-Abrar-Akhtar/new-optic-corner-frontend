"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Tag,
  ShieldAlert,
  Settings,
  Grid,
  Info,
} from "lucide-react";
import { Product, CartItem } from "@/types";

// Featured Product list (matching original prices & styles)
const featuredProducts: Product[] = [
  {
    id: "sunglasses-1",
    name: "Classic Sunglasses",
    category: "sunglasses",
    price: 850,
    tag: "newin",
    image: "🕶️",
    desc: "UV protected premium finish",
  },
  {
    id: "power-glasses-1",
    name: "Acetate Power Frame",
    category: "powerglasses",
    price: 850,
    tag: "newin",
    image: "👓",
    desc: "Lightweight flexible arms",
  },
  {
    id: "sunglasses-2",
    name: "Fancy Sunglasses",
    category: "sunglasses",
    price: 975,
    tag: "hot",
    image: "🕶️",
    desc: "Stylish oversized design",
  },
  {
    id: "sunglasses-3",
    name: "Latest Fancy Sunglasses",
    category: "sunglasses",
    price: 775,
    tag: "newin",
    image: "🕶️",
    desc: "Fashionable unisex look",
  },
];

const categoryList = [
  {
    name: "Power Glasses",
    path: "/power-glasses",
    icon: "👓",
    bg: "bg-blue-50 dark:bg-slate-900 border-blue-100",
    desc: "Custom prescription lenses & lightweight designer frames.",
  },
  {
    name: "Sunglasses",
    path: "/sunglasses",
    icon: "🕶️",
    bg: "bg-amber-50 dark:bg-slate-900 border-amber-100",
    desc: "100% UV Protected polarized aviators, wayfarers, cat-eyes.",
  },
  {
    name: "Bluecut Lenses",
    path: "/bluecut",
    icon: "💻",
    bg: "bg-indigo-50 dark:bg-slate-900 border-indigo-100",
    desc: "Anti-radiation blue-light filters for screen usage.",
  },
  {
    name: "Contact Lenses",
    path: "/contact-lens",
    icon: "👁️",
    bg: "bg-purple-50 dark:bg-slate-900 border-purple-100",
    desc: "Comfortable soft contact lenses from leading brands.",
  },
];

const frameShapes = [
  "Rectangle",
  "Cat Eye",
  "Round Eye",
  "Wayfarer",
  "Ful Vue",
  "Biker",
  "Clubmaster",
  "Oval",
];

export default function HomePage() {
  const addToCart = (product: Product) => {
    try {
      const stored = localStorage.getItem("noc_cart");
      const items: CartItem[] = stored ? JSON.parse(stored) : [];
      const existingIndex = items.findIndex((item: CartItem) => item.id === product.id);

      if (existingIndex > -1) {
        items[existingIndex].quantity += 1;
      } else {
        items.push({ ...product, quantity: 1 });
      }

      localStorage.setItem("noc_cart", JSON.stringify(items));
      // Dispatch custom event to notify Navbar
      window.dispatchEvent(new Event("noc-cart-updated"));
      alert(`${product.name} added to cart!`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero / Eyewear Collection Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-500/15 border border-blue-500/30 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>New Eyewear Collection 2026</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none">
              Perfect Vision, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">
                Premium Style
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Latest UV sunglasses, specialized prescription frames, bluecut lenses, and comfortable contact lenses. Repair services undertaken in Kathmandu, Nepal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/sunglasses"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-8 rounded-lg shadow-lg hover:shadow-blue-500/20 transition-all flex items-center space-x-2"
              >
                <span>Shop Sunglasses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/power-glasses"
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3.5 px-8 rounded-lg border border-slate-700 transition-all"
              >
                Order Prescriptions
              </Link>
            </div>
          </div>
          {/* Hero Visual Mockup */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-gradient-to-tr from-slate-900 to-indigo-950 rounded-2xl border border-slate-800 p-8 flex flex-col justify-center items-center shadow-2xl">
              <span className="text-9xl mb-4 animate-pulse select-none">🕶️</span>
              <div className="text-center space-y-1">
                <p className="text-xs uppercase tracking-widest text-blue-400 font-bold">New Optic Corner</p>
                <h3 className="text-lg font-bold">Kathmandu&apos;s Finest Eye Care</h3>
                <p className="text-xs text-slate-400">Direct From Factory. No Overhead Middlemen.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            <Grid className="w-3.5 h-3.5" />
            <span>Discover Specialties</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Shop by Category</h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm">
            Explore carefully crafted categories built to deliver pure optical comfort and contemporary styles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryList.map((cat, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all hover:shadow-md flex flex-col justify-between ${cat.bg}`}
            >
              <div className="space-y-4">
                <span className="text-4xl select-none" role="img" aria-label={cat.name}>
                  {cat.icon}
                </span>
                <h3 className="text-lg font-bold">{cat.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.desc}</p>
              </div>
              <Link
                href={cat.path}
                className="mt-6 inline-flex items-center space-x-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Promotional Offer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-indigo-800">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_80%,rgba(59,130,246,0.25),rgba(255,255,255,0))]" />
          <div className="max-w-2xl relative z-10 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Tag className="w-3.5 h-3.5" />
              <span>Limited Time Deal</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Buy 2 Get 1 Free Sunglasses!</h2>
            <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
              Order any 2 sunglasses or prescription glasses, and choose a third sunglass completely for FREE (Free pair cannot be prescription customization). Build your custom optical cart to see the discount instantly!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/sunglasses"
                className="bg-white hover:bg-slate-100 text-blue-900 font-bold py-3 px-6 rounded-lg shadow-md transition-colors"
              >
                Claim Offer Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Popular Picks</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight mt-1">Featured Products</h2>
          </div>
          <Link
            href="/sunglasses"
            className="inline-flex items-center space-x-1 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span>View All Eyewear</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="p-4 space-y-3">
                {/* Image Mockup */}
                <div className="bg-slate-100 dark:bg-slate-800 rounded-xl aspect-square flex items-center justify-center relative overflow-hidden group-hover:bg-slate-200 dark:group-hover:bg-slate-750 transition-colors">
                  <span className="text-6xl select-none group-hover:scale-110 transition-transform duration-300">
                    {prod.image}
                  </span>
                  {prod.tag && (
                    <span className="absolute top-2.5 left-2.5 bg-rose-600 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      {prod.tag}
                    </span>
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-indigo-600 tracking-widest dark:text-indigo-400">
                    {prod.category}
                  </span>
                  <h3 className="font-bold text-slate-950 dark:text-slate-50 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{prod.desc}</p>
                </div>
              </div>
              <div className="px-4 pb-4 pt-2 border-t border-gray-50 dark:border-slate-850 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Price</span>
                  <p className="font-extrabold text-blue-600 dark:text-blue-400 text-sm">
                    रु {prod.price.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => addToCart(prod)}
                  className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs py-2 px-3.5 rounded-lg transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. How to Order Prescription Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-gray-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              <Info className="w-3.5 h-3.5" />
              <span>Easy Customization</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-slate-50">
              Order Prescription Glasses Online
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Wondering how to buy spectacles online? New Optic Corner offers customized prescription lenses paired with 100+ fashion styles of premium frames. Crafted directly by professionals without middlemen overhead, we bring the best quality eyewear to your doorstep in Nepal.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-2.5">
                <span className="bg-blue-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-xs text-slate-500">Choose a stylish frame from Sunglasses or Power Glasses list.</p>
              </div>
              <div className="flex items-start space-x-2.5">
                <span className="bg-blue-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <p className="text-xs text-slate-500">Provide prescription details or photo in the shopping cart checkout.</p>
              </div>
              <div className="flex items-start space-x-2.5">
                <span className="bg-blue-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-xs text-slate-500">Choose custom Bluecut, Photochromic (transitional), or standard lenses.</p>
              </div>
              <div className="flex items-start space-x-2.5">
                <span className="bg-blue-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  4
                </span>
                <p className="text-xs text-slate-500">Order via WhatsApp / Viber to easily coordinate with our opticians.</p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/power-glasses"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg text-sm transition-colors inline-block"
              >
                Select Glasses Now
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square bg-white dark:bg-slate-950 border border-gray-100 dark:border-slate-850 rounded-2xl p-6 flex flex-col justify-center items-center shadow-md">
              <span className="text-7xl mb-4 select-none">📈</span>
              <h4 className="font-extrabold text-sm mb-1">Snellen Eye Chart</h4>
              <p className="text-xs text-slate-400 text-center px-4">
                We manufacture and fit glasses accurately according to standard power prescriptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop by Frame Shape Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Settings className="w-3.5 h-3.5" />
            <span>Style Guidelines</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Shop by Frame Shape</h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm">
            Different faces match different styles. Find frames tailored to complement your facial structure.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {frameShapes.map((shape, idx) => (
            <Link
              key={idx}
              href="/power-glasses"
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl text-center font-bold hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all shadow-sm"
            >
              <div className="text-2xl mb-1.5 select-none">👓</div>
              <p className="text-sm uppercase tracking-wide">{shape}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Safety Warning & Verification */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-amber-200 bg-amber-50/40 dark:bg-amber-950/10 dark:border-amber-900/40 p-6 rounded-2xl flex items-start space-x-3.5">
          <ShieldAlert className="w-6 h-6 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-amber-800 dark:text-amber-400 text-sm">Optic Health Notice</h4>
            <p className="text-xs text-amber-700 dark:text-slate-300 leading-relaxed">
              We recommend routine eye screenings every 12–24 months. Please verify that your entered prescription details are written accurately by a licensed ophthalmologist or optometrist before final custom optical order checkout.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
