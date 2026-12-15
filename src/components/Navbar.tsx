"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Menu, X, Phone, MapPin, ChevronDown } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { CartItem } from "@/types";

const links = [
  { label: "Sunglasses", href: "/sunglasses" },
  { label: "Power glasses", href: "/power-glasses" },
  { label: "Bluecut", href: "/bluecut" },
  { label: "Contact lenses", href: "/contact-lens" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const storedCart = localStorage.getItem("noc_cart");
        const items: CartItem[] = storedCart ? JSON.parse(storedCart) : [];
        setCartCount(items.reduce((sum, item) => sum + (item.quantity || 1), 0));
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();
    window.addEventListener("noc-cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
    return () => {
      window.removeEventListener("noc-cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E4EBE7] bg-[#FBFCFA]/95 shadow-[0_5px_25px_-22px_rgba(15,45,55,0.4)] backdrop-blur-xl">
      <div className="bg-[#123D4B] px-4 py-2 text-[10px] font-medium tracking-wide text-[#E3F0EC] sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <span className="flex items-center gap-2"><span className="text-sm">🇳🇵</span> A clearer view of your style — New Optic Corner, Nepal</span>
          <div className="hidden items-center gap-5 sm:flex">
            <a href="tel:+9779849146927" className="inline-flex items-center gap-1.5 transition hover:text-white"><Phone className="h-3 w-3" /> +977 9849146927</a>
            <span className="inline-flex items-center gap-1.5 text-[#B8D5CE]"><MapPin className="h-3 w-3" /> Kathmandu, Nepal</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="New Optic Corner home">
            <Image src="/brand/noc-wordmark.svg" alt="New Optic Corner" width={300} height={60} priority className="h-12 w-auto sm:h-[54px]" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#526A70] transition hover:text-[#278783]">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link href="/cart" className="relative inline-flex h-11 items-center gap-2 rounded-full border border-[#DCE7E2] bg-white px-3.5 text-[#173D4B] transition hover:border-[#8BBDB1] hover:bg-[#F2F8F5]" aria-label="Shopping bag">
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="hidden text-xs font-semibold sm:inline">Bag</span>
              {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#B84F42] px-1 text-[10px] font-bold text-white">{cartCount}</span>}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-[#DCE7E2] text-[#173D4B] transition hover:bg-[#F2F8F5] lg:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-[#E4EBE7] bg-[#FBFCFA] px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            <Link href="/" onClick={() => setIsOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-[#173D4B] hover:bg-[#EEF5F1]">Home</Link>
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-[#526A70] hover:bg-[#EEF5F1] hover:text-[#173D4B]">
                {link.label}<ChevronDown className="h-4 w-4 -rotate-90 text-[#8AA7A0]" />
              </Link>
            ))}
            <a href="tel:+9779849146927" className="mt-2 flex items-center gap-2 rounded-xl bg-[#123D4B] px-4 py-3 text-sm font-semibold text-white"><Phone className="h-4 w-4" /> Call New Optic Corner</a>
          </nav>
        </div>
      )}
    </header>
  );
}
