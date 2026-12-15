"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageSquare, Compass, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#12313D] text-slate-300 border-t border-[#234B55]">
      {/* Newsletter Signup Banner */}
      <div className="bg-gradient-to-r from-[#153E4B] via-[#12313D] to-[#153E4B] border-b border-[#234B55] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="md:max-w-md">
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Subscribe to our Newsletter</h3>
            <p className="text-sm text-slate-400">
              Get updated about special offers, exclusive promotions, new frame arrivals, and direct discounts.
            </p>
          </div>
          <div className="w-full md:w-auto max-w-md">
            {subscribed ? (
              <div className="bg-blue-900/40 border border-blue-500 text-blue-200 px-4 py-3 rounded-lg text-sm text-center font-medium animate-pulse">
                🎉 Thank you for subscribing! We will keep you posted.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-required="true"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-400 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Company Column */}
        <div className="space-y-4">
          <Image src="/brand/noc-wordmark.svg" alt="New Optic Corner" width={230} height={46} className="h-11 w-auto rounded-lg bg-white px-2 py-1" />
          <p className="text-sm text-slate-400 leading-relaxed">
            Premium optical store based in Kathmandu, Nepal. Providing highest quality prescription eyeglasses, designer sunglasses, and contact lenses at direct factory prices.
          </p>
          <div className="flex space-x-3 text-xs font-semibold text-slate-400">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Certified Optic Store</span>
            </span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/legal/about_us" className="hover:text-white transition-colors">
                About us
              </Link>
            </li>
            <li>
              <Link href="/legal/privacy_policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/terms_and_conditions" className="hover:text-white transition-colors">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Help Center Column */}
        <div>
          <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-4">Help & FAQ</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/legal/faqs" className="hover:text-white transition-colors">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/legal/returns" className="hover:text-white transition-colors">
                Returns
              </Link>
            </li>
            <li>
              <Link href="/legal/prescription" className="hover:text-white transition-colors">
                Prescriptions Help
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Contact Column */}
        <div>
          <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <Compass className="w-5 h-5 text-blue-500 shrink-0" />
              <span>
                <strong>Owner:</strong> Abdullah Muslim<br />
                New Optic Corner, Nepal
              </span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-blue-500 shrink-0" />
              <a href="tel:+9779849146927" className="hover:text-white transition-colors">
                +977 9849146927
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
              <a href="tel:+9779863589786" className="hover:text-white transition-colors">
                +977 9863589786
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-green-500 shrink-0" />
              <a
                href="https://wa.me/9779863589786"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Viber / WhatsApp: +977 9863589786
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom copyright bar */}
      <div className="bg-[#0D2732] border-t border-[#234B55] text-slate-500 text-xs py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p>© Copyright 2026. New Optic Corner. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Designed and developed for New Optic Corner</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
