"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Eye,
  Glasses,
  Heart,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Product, CartItem } from "@/types";
import { useStoreProducts } from "@/lib/use-store-products";

const categoryList = [
  {
    name: "Sunglasses",
    path: "/sunglasses",
    image: "/images/category-sunglasses.svg",
    eyebrow: "Everyday statement",
    desc: "Explore modern silhouettes, timeless classics and sun-ready styles.",
  },
  {
    name: "Power Glasses",
    path: "/power-glasses",
    image: "/images/category-power-glasses.svg",
    eyebrow: "Made for your vision",
    desc: "Find frames for your prescription and your personal style.",
  },
  {
    name: "Bluecut Lenses",
    path: "/bluecut",
    image: "/images/category-bluecut.svg",
    eyebrow: "Screen-time essentials",
    desc: "Discover bluecut lens options for your everyday screen routine.",
  },
  {
    name: "Contact Lenses",
    path: "/contact-lens",
    image: "/images/category-contact-lens.svg",
    eyebrow: "A lighter look",
    desc: "Browse contact lens options and find the right fit for you.",
  },
];

const categoryImages: Record<string, string> = {
  sunglasses: "/images/category-sunglasses.svg",
  powerglasses: "/images/category-power-glasses.svg",
  bluecut: "/images/category-bluecut.svg",
  contactlens: "/images/category-contact-lens.svg",
};

export default function HomePage() {
  const featuredProducts = useStoreProducts("").slice(0, 4);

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
      window.dispatchEvent(new Event("noc-cart-updated"));
      alert(`${product.name} added to cart!`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="overflow-hidden bg-[#F7F8F5] pb-16 text-[#142D3B]">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_35%,#DCEBE7_0%,#F7F8F5_50%,#F7F8F5_100%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-8 lg:py-20">
          <div className="max-w-xl space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B9D4CF] bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#287D7B] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Eyewear, thoughtfully selected
            </div>
            <div className="space-y-4">
              <h1 className="text-[2.7rem] font-semibold leading-[1.06] tracking-[-0.055em] text-[#123047] sm:text-6xl lg:text-[4.4rem]">
                See clearly.
                <span className="mt-1 block font-serif font-normal italic text-[#278783]">Look confidently.</span>
              </h1>
              <p className="max-w-lg text-base leading-8 text-[#5B7078] sm:text-lg">
                Find eyewear that feels like you. Explore sunglasses, prescription frames, bluecut lenses and contact lenses from New Optic Corner.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/sunglasses" className="inline-flex items-center gap-3 rounded-full bg-[#123D4B] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#123D4B]/15 transition hover:-translate-y-0.5 hover:bg-[#1C5961]">
                Explore eyewear <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/power-glasses" className="inline-flex items-center gap-2 rounded-full border border-[#B8C9C7] bg-white/70 px-7 py-4 text-sm font-semibold text-[#234653] transition hover:border-[#278783] hover:bg-white">
                Prescription frames
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DDE5E1] pt-6 text-xs font-medium text-[#62777B]">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#278783]" /> Thoughtful optical choices</span>
              <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-[#278783]" /> Nepal-wide delivery options</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#A7C9C1]/60" />
            <div className="absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-[#D5E6E0]/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#DCEBE7] shadow-[0_30px_80px_-35px_rgba(18,48,71,0.38)]">
              <Image src="/images/hero-eyewear.svg" alt="Premium eyewear styling from New Optic Corner" width={1100} height={900} priority className="h-auto w-full object-cover" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 rounded-2xl border border-white/50 bg-white/75 p-4 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#278783]">New Optic Corner</p>
                  <p className="mt-1 text-sm font-semibold text-[#17394A] sm:text-base">A clearer view of your style.</p>
                </div>
                <span className="rounded-full bg-[#123D4B] p-3 text-white"><Eye className="h-5 w-5" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#278783]">Find your fit</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#15394A] sm:text-4xl">Explore the collection</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#687D80]">The right pair brings comfort, confidence and a little more personality to every day.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {categoryList.map((cat, idx) => (
            <Link key={cat.path} href={cat.path} className="group overflow-hidden rounded-[1.6rem] border border-[#E2E9E5] bg-white shadow-[0_8px_30px_-22px_rgba(20,50,60,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-25px_rgba(20,50,60,0.3)]">
              <div className="relative overflow-hidden bg-[#EAF1EE]">
                <Image src={cat.image} alt={cat.name} width={700} height={520} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#287D7B] backdrop-blur">{cat.eyebrow}</span>
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#17394A]">{cat.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#718185]">{cat.desc}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D8E5E0] text-[#287D7B] transition group-hover:border-[#287D7B] group-hover:bg-[#287D7B] group-hover:text-white"><ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#123D4B] px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-12 h-56 w-56 rounded-full border border-white/10" />
          <div className="relative z-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9BD5CA]">A more personal fit</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Your prescription. Your frame. Your way.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#D2E2DF]">Browse frames, review lens options and share your prescription details when you are ready to order.</p>
            </div>
            <Link href="/power-glasses" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#E8F3EF] px-6 py-3.5 text-sm font-bold text-[#123D4B] transition hover:bg-white">Explore power glasses <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#278783]">Worth a closer look</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#15394A] sm:text-4xl">Featured eyewear</h2>
          </div>
          <Link href="/sunglasses" className="inline-flex items-center gap-2 text-sm font-semibold text-[#287D7B] hover:text-[#123D4B]">Browse all products <ArrowRight className="h-4 w-4" /></Link>
        </div>
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((prod) => {
              const productImage = prod.image && (prod.image.startsWith("http") || prod.image.startsWith("/"))
                ? prod.image
                : categoryImages[String(prod.category || "").toLowerCase()] || "/images/category-power-glasses.svg";
              return (
                <article key={prod.id} className="group overflow-hidden rounded-[1.5rem] border border-[#E2E9E5] bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#163B4A]/10">
                  <div className="relative overflow-hidden bg-[#EDF2EF]">
                    <img src={productImage} alt={prod.name} loading="lazy" className="aspect-square w-full object-contain p-5 transition duration-500 group-hover:scale-[1.04]" />
                    {prod.tag && <span className="absolute left-4 top-4 rounded-full bg-[#B84F42] px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-white">{prod.tag}</span>}
                  </div>
                  <div className="space-y-3 p-5">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#278783]">{prod.category}</p>
                      <h3 className="mt-1 line-clamp-1 font-semibold text-[#17394A]">{prod.name}</h3>
                      <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-[#718185]">{prod.desc}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#EEF1EE] pt-3">
                      <p className="font-bold text-[#17394A]">रु {prod.price.toLocaleString()}</p>
                      <button onClick={() => addToCart(prod)} className="rounded-full bg-[#123D4B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#287D7B]">Add to cart</button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#C9D8D2] bg-white/70 px-6 py-12 text-center">
            <Glasses className="mx-auto h-8 w-8 text-[#7FAAA1]" />
            <p className="mt-3 font-semibold text-[#17394A]">New arrivals are being prepared</p>
            <p className="mt-1 text-sm text-[#718185]">Explore the collections while we update our featured selection.</p>
            <Link href="/sunglasses" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#287D7B]">Explore sunglasses <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-[2rem] border border-[#E1E9E4] bg-white p-6 sm:grid-cols-3 sm:p-8">
          <div className="flex items-start gap-3"><span className="rounded-2xl bg-[#E8F2EE] p-3 text-[#278783]"><BadgeCheck className="h-5 w-5" /></span><div><h3 className="font-semibold text-[#17394A]">Guided choices</h3><p className="mt-1 text-xs leading-5 text-[#718185]">Get help choosing frames and lens options.</p></div></div>
          <div className="flex items-start gap-3"><span className="rounded-2xl bg-[#E8F2EE] p-3 text-[#278783]"><Heart className="h-5 w-5" /></span><div><h3 className="font-semibold text-[#17394A]">Style meets comfort</h3><p className="mt-1 text-xs leading-5 text-[#718185]">Explore options for different needs and looks.</p></div></div>
          <div className="flex items-start gap-3"><span className="rounded-2xl bg-[#E8F2EE] p-3 text-[#278783]"><Truck className="h-5 w-5" /></span><div><h3 className="font-semibold text-[#17394A]">Serving Nepal</h3><p className="mt-1 text-xs leading-5 text-[#718185]">Contact us for delivery and order support.</p></div></div>
        </div>
      </section>
    </div>
  );
}
