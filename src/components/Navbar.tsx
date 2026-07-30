"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X, Phone, MapPin } from "lucide-react";
import { CartItem } from "@/types";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Basic local storage-based cart count listener
    const updateCartCount = () => {
      try {
        const storedCart = localStorage.getItem("noc_cart");
        if (storedCart) {
          const items: CartItem[] = JSON.parse(storedCart);
          const totalItems = items.reduce((sum: number, item: CartItem) => sum + (item.quantity || 1), 0);
          setCartCount(totalItems);
        } else {
          setCartCount(0);
        }
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();

    // Listen for custom event when items are added to cart
    window.addEventListener("noc-cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("noc-cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Top Banner with Nepal Flag & Short Contact */}
      <div className="bg-gradient-to-r from-red-600 via-blue-800 to-red-600 text-white text-xs py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="inline-block animate-bounce text-sm">🇳🇵</span>
            <span>We Bring Your Vision Perfect — New Optic Corner Nepal</span>
          </div>
          <div className="hidden sm:flex items-center space-x-4">
            <a href="tel:+9779849146927" className="hover:underline flex items-center space-x-1">
              <Phone className="w-3 h-3" />
              <span>+977 9849146927</span>
            </a>
            <span className="flex items-center space-x-1 text-slate-100">
              <MapPin className="w-3 h-3" />
              <span>Kathmandu, Nepal</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Branding */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-900 dark:from-sky-400 dark:to-indigo-300">
                NEW OPTIC CORNER
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold tracking-wide uppercase">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400">
              Home
            </Link>
            <Link href="/sunglasses" className="text-gray-700 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400">
              Sunglasses
            </Link>
            <Link href="/power-glasses" className="text-gray-700 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400">
              Power Glasses
            </Link>
            <Link href="/contact-lens" className="text-gray-700 hover:text-blue-600 transition-colors dark:text-slate-200 dark:hover:text-blue-400">
              Contact Lens
            </Link>
          </nav>

          {/* Cart Icon & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative p-2 text-gray-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400 transition-all" aria-label="Cart">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400 transition-all focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-4 pt-2 pb-4 space-y-2">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-gray-700 hover:bg-gray-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            Home
          </Link>
          <Link
            href="/sunglasses"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-gray-700 hover:bg-gray-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            Sunglasses
          </Link>
          <Link
            href="/power-glasses"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-gray-700 hover:bg-gray-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            Power Glasses
          </Link>
          <Link
            href="/contact-lens"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-gray-700 hover:bg-gray-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            Contact Lens
          </Link>
        </div>
      )}
    </header>
  );
}
