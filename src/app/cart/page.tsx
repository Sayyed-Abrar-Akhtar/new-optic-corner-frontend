"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Trash2, PhoneCall, Plus, Minus, FileText, Upload, CheckCircle2, ChevronRight, Eye, ShieldAlert } from "lucide-react";
import { CartItem } from "@/types";

// Isolated helper outside the component to keep React hooks purity check 100% happy
function getFallbackOrderId(): string {
  return "NOC-" + Math.floor(100000 + Math.random() * 900000);
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // Prescription selection states
  const [prescriptionMethod, setPrescriptionMethod] = useState<"upload" | "manual" | "none">("upload");
  
  // File upload state
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [prescriptionFileName, setPrescriptionFileName] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState("");
  const [checkoutError, setCheckoutError] = useState("");

  // Manual values state typed as a robust string record to prevent any typescript and render warnings
  const [manualValues, setManualValues] = useState<Record<string, string>>({
    odSph: "", odCyl: "", odAxis: "", odAdd: "",
    osSph: "", osCyl: "", osAxis: "", osAdd: "",
    pd: ""
  });

  const [additionalNotes, setAdditionalNotes] = useState("");

  useEffect(() => {
    const loadCart = () => {
      try {
        const stored = localStorage.getItem("noc_cart");
        if (stored) {
          setCartItems(JSON.parse(stored));
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadCart();
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCartItems(updated);
    localStorage.setItem("noc_cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("noc-cart-updated"));
  };

  const removeItem = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("noc_cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("noc-cart-updated"));
  };

  const handleManualValueChange = (field: string, val: string) => {
    setManualValues((prev) => ({ ...prev, [field]: val }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPrescriptionFile(file);
      setPrescriptionFileName(file.name);
      setUploadSuccessMessage("");
    }
  };

  // Compute Total and apply Buy 2 Get 1 Free Promo
  const calculatePricing = () => {
    let subtotal = 0;
    let itemsCount = 0;
    const sunglassesPrices: number[] = [];

    cartItems.forEach((item) => {
      const qty = item.quantity || 1;
      subtotal += item.price * qty;
      itemsCount += qty;
      if (item.category === "sunglasses") {
        for (let i = 0; i < qty; i++) {
          sunglassesPrices.push(item.price);
        }
      }
    });

    // Sort sunglasses prices ascending so the cheapest pair is free
    sunglassesPrices.sort((a, b) => a - b);
    let discount = 0;
    const numFreePairs = Math.floor(sunglassesPrices.length / 3);
    for (let i = 0; i < numFreePairs; i++) {
      discount += sunglassesPrices[i];
    }

    const finalTotal = subtotal - discount;

    return {
      subtotal,
      discount,
      finalTotal,
      itemsCount,
    };
  };

  const { subtotal, discount, finalTotal, itemsCount } = calculatePricing();

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail || !deliveryAddress) {
      alert("Please fill out your name, phone, email and delivery address to checkout!");
      return;
    }

    setIsUploading(true);
    setCheckoutError("");
    setUploadSuccessMessage("");

    let uploadedFileUrl = "";
    // Default fallback order ID
    let serverOrderId = getFallbackOrderId();
    let checkoutSuccessful = false;

    // Call API Route to process form & prescription uploads
    try {
      const formData = new FormData();
      formData.append("customerName", customerName);
      formData.append("customerPhone", customerPhone);
      formData.append("customerEmail", customerEmail);
      formData.append("deliveryAddress", deliveryAddress);
      formData.append("prescriptionMethod", prescriptionMethod);
      formData.append("cartItems", JSON.stringify(cartItems));
      formData.append("additionalNotes", additionalNotes);

      if (prescriptionMethod === "upload" && prescriptionFile) {
        formData.append("prescriptionFile", prescriptionFile);
      } else if (prescriptionMethod === "manual") {
        formData.append("manualValues", JSON.stringify(manualValues));
      }

      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const apiUrl = baseUrl ? `${baseUrl.replace(/\/$/, "")}/api/prescription` : "/api/prescription";

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const resData = await response.json();
        serverOrderId = resData.orderId || serverOrderId;
        uploadedFileUrl = resData.fileUrl || "";
        setUploadSuccessMessage("Prescription form uploaded and processed securely!");
        checkoutSuccessful = true;
      } else {
        let errorText = "";
        try {
          const resData = await response.json();
          errorText = resData.error || `Server error (${response.status})`;
        } catch {
          errorText = `HTTP error ${response.status}`;
        }
        setCheckoutError(errorText);
        alert(`Checkout Error: ${errorText}`);
      }
    } catch (err) {
      console.error("Failed to post to backend API:", err);
      const errorMsg = "Network error. Failed to reach the server. Please check your internet connection and try again.";
      setCheckoutError(errorMsg);
      alert(errorMsg);
    } finally {
      setIsUploading(false);
    }

    if (!checkoutSuccessful) {
      return;
    }

    // Generate neat text receipt for WhatsApp checkout
    let message = `*NEW OPTIC CORNER ORDER DIRECT CHECKOUT*\n`;
    message += `----------------------------------------\n`;
    message += `*Order Reference ID:* ${serverOrderId}\n`;
    message += `👤 Name: ${customerName}\n`;
    message += `📞 Phone: ${customerPhone}\n`;
    message += `📍 Delivery Address: ${deliveryAddress}\n\n`;

    message += `*Order Summary:*\n`;
    cartItems.forEach((item) => {
      message += `• ${item.name} (x${item.quantity}) - रु ${(item.price * item.quantity).toLocaleString()}\n`;
    });
    message += `\n`;

    if (discount > 0) {
      message += `💰 Subtotal: रु ${subtotal.toLocaleString()}\n`;
      message += `🎁 Buy 2 Get 1 Discount: -रु ${discount.toLocaleString()}\n`;
    }
    message += `⭐ *TOTAL TO PAY: रु ${finalTotal.toLocaleString()}*\n`;
    message += `----------------------------------------\n`;

    if (prescriptionMethod === "upload" && prescriptionFileName) {
      message += `📄 *Prescription File:* Uploaded & saved (${prescriptionFileName})\n`;
      if (uploadedFileUrl) {
        message += `🔗 *Access Link:* ${uploadedFileUrl}\n`;
      }
    } else if (prescriptionMethod === "manual") {
      message += `👓 *Manual Prescription Coordinates:*\n`;
      message += `👉 RIGHT EYE (OD): SPH ${manualValues.odSph || "0.00"}, CYL ${manualValues.odCyl || "0.00"}, AXIS ${manualValues.odAxis || "0"}, ADD ${manualValues.odAdd || "0"}\n`;
      message += `👉 LEFT EYE (OS): SPH ${manualValues.osSph || "0.00"}, CYL ${manualValues.osCyl || "0.00"}, AXIS ${manualValues.osAxis || "0"}, ADD ${manualValues.osAdd || "0"}\n`;
      message += `👉 PD: ${manualValues.pd || "Not provided"}\n`;
    } else {
      message += `📝 *Prescription:* No prescription provided (Standard glasses format).\n`;
    }

    if (additionalNotes.trim()) {
      message += `📝 *Custom Instructions:* ${additionalNotes}\n`;
    }

    message += `\n_Please confirm our order and dispatch details. Thanks!_`;

    // Encode message and redirect to WhatsApp of the Owner Abdullah Muslim (+9779863589786)
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9779863589786?text=${encoded}`;
    window.open(whatsappUrl, "_blank");
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center space-y-6">
        <div className="bg-slate-100 dark:bg-slate-900 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-5xl select-none">
          🛒
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black">Your Cart is Empty!</h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            Choose from our premium power frames, anti-glare bluecut lenses, sunglasses or FDA-approved contact lenses.
          </p>
        </div>
        <Link
          href="/"
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl text-sm transition-colors inline-block"
        >
          Explore Catalogues
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <h1 className="text-4xl font-extrabold tracking-tight">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart List Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-5xl bg-slate-50 dark:bg-slate-800 p-3 rounded-xl select-none shrink-0">
                    {item.image || "👓"}
                  </span>
                  <div>
                    <h3 className="font-bold text-base leading-snug">{item.name}</h3>
                    <p className="text-xs text-slate-400 capitalize">{item.category || "spectacles"}</p>
                    <p className="font-extrabold text-blue-600 dark:text-blue-400 text-sm mt-1">
                      रु {item.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Quantity Adjust controls */}
                <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                  <div className="flex items-center border border-gray-150 dark:border-slate-850 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-800 text-xs">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3.5 font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Promotion / Instruction box */}
          <div className="bg-gradient-to-tr from-blue-900/10 via-indigo-900/5 to-slate-900/10 border border-blue-100 dark:border-slate-850 p-6 rounded-3xl space-y-3">
            <h4 className="font-bold text-sm text-blue-900 dark:text-blue-400 flex items-center space-x-1.5">
              <span>🎁 Buy 2 Get 1 Free Applied Automatically</span>
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              When you checkout sunglasses, our algorithm identifies pairs in bundles of 3 and automatically discounts the cheapest item down to रु 0.00!
            </p>
          </div>

          {/* Detailed Prescription Selector section */}
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xs space-y-6">
            <div className="flex items-center space-x-2 border-b border-gray-100 dark:border-slate-850 pb-4">
              <FileText className="w-5 h-5 text-blue-600 shrink-0" />
              <h3 className="font-extrabold text-lg">Detailed Prescription Form</h3>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Choose how you want to provide your prescription guidelines. Our specialized optical lab technicians fit custom power lenses strictly matching your medical parameters.
              </p>

              {/* Prescription Selector Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: "upload", label: "Upload Photo", desc: "Scan slip" },
                  { key: "manual", label: "Manual Form", desc: "Enter values" },
                  { key: "none", label: "Standard", desc: "No power" }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setPrescriptionMethod(tab.key as "upload" | "manual" | "none")}
                    className={`p-3.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                      prescriptionMethod === tab.key
                        ? "border-blue-600 bg-blue-50/40 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-400 font-bold"
                        : "border-gray-150 bg-slate-50/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-850/40 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs"
                    }`}
                  >
                    <span className="text-xs font-bold leading-none">{tab.label}</span>
                    <span className="text-[10px] text-slate-400 font-medium leading-none">{tab.desc}</span>
                  </button>
                ))}
              </div>

              {/* 1. Upload Option */}
              {prescriptionMethod === "upload" && (
                <div className="border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-6 text-center space-y-4 bg-slate-50/40 dark:bg-slate-900/50 transition-all hover:border-blue-400">
                  <div className="mx-auto w-12 h-12 rounded-full bg-blue-100 dark:bg-slate-800 flex items-center justify-center text-blue-600">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {prescriptionFileName || "Choose your prescription slip image"}
                    </p>
                    <p className="text-[10px] text-slate-400">Supports PNG, JPEG, PDF files up to 10MB</p>
                  </div>
                  <div>
                    <label className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer inline-flex items-center space-x-1.5 transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Browse Files</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* 2. Manual Form Coordinates */}
              {prescriptionMethod === "manual" && (
                <div className="space-y-4 border border-gray-100 dark:border-slate-850 p-4 sm:p-5 rounded-2xl bg-slate-50/30 dark:bg-slate-900/30 text-xs">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Power values coordinates:</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Right Eye (OD) */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-1 border-b border-gray-100 dark:border-slate-850 pb-1.5">
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                        <span className="font-extrabold text-xs text-slate-700 dark:text-slate-300">RIGHT EYE (OD)</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {["Sph", "Cyl", "Axis", "Add"].map((fld) => (
                          <div key={fld}>
                            <label className="block text-[10px] text-slate-400 mb-1">{fld.toUpperCase()}</label>
                            <input
                              type="text"
                              placeholder="0.00"
                              value={manualValues[`od${fld}`] || ""}
                              onChange={(e) => handleManualValueChange(`od${fld}`, e.target.value)}
                              className="w-full bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg p-2 text-center text-xs text-slate-800 dark:text-white font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Left Eye (OS) */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-1 border-b border-gray-100 dark:border-slate-850 pb-1.5">
                        <span className="w-2 h-2 rounded-full bg-indigo-500" />
                        <span className="font-extrabold text-xs text-slate-700 dark:text-slate-300">LEFT EYE (OS)</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {["Sph", "Cyl", "Axis", "Add"].map((fld) => (
                          <div key={fld}>
                            <label className="block text-[10px] text-slate-400 mb-1">{fld.toUpperCase()}</label>
                            <input
                              type="text"
                              placeholder="0.00"
                              value={manualValues[`os${fld}`] || ""}
                              onChange={(e) => handleManualValueChange(`os${fld}`, e.target.value)}
                              className="w-full bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg p-2 text-center text-xs text-slate-800 dark:text-white font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* PD Parameter */}
                  <div className="pt-2">
                    <label className="block text-[10px] text-slate-400 mb-1">PUPILLARY DISTANCE (PD) *</label>
                    <input
                      type="text"
                      placeholder="e.g. 63mm"
                      value={manualValues.pd || ""}
                      onChange={(e) => handleManualValueChange("pd", e.target.value)}
                      className="w-28 bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg p-2 text-center text-xs text-slate-800 dark:text-white font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* 3. None (Standard Fashion) */}
              {prescriptionMethod === "none" && (
                <div className="bg-slate-50/40 dark:bg-slate-900/50 p-4 rounded-2xl border border-gray-100 dark:border-slate-850 text-xs text-slate-500 leading-relaxed flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Standard Non-Prescription lenses. Fits with zero-power visual protection styling.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Direct Checkout Summary Panel */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-6">
          <h2 className="font-extrabold text-xl tracking-tight">Checkout Details</h2>

          <form onSubmit={handleCheckout} className="space-y-4 text-xs">
            {/* Customer Info */}
            <div className="space-y-3">
              <div>
                <label className="block text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ram Bahadur"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg px-4.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +977 9849146927"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg px-4.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg px-4.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-slate-500 font-bold mb-1.5 uppercase tracking-wide">
                  Delivery Address in Nepal *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. New Road, Kathmandu"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg px-4.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white"
                />
              </div>
            </div>

            {/* Additional Custom notes */}
            <div>
              <label className="block text-slate-500 font-bold mb-1.5 uppercase tracking-wide flex items-center space-x-1">
                <span>Additional Custom Notes / Instructions</span>
              </label>
              <textarea
                placeholder="Write any custom requests (e.g. Please fit with high index 1.67 Bluecut lens or transitional gray customizations)..."
                rows={3}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-850 rounded-lg px-4.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-white"
              />
            </div>

            {/* Upload message if successful */}
            {uploadSuccessMessage && (
              <div className="bg-emerald-50/50 border border-emerald-500 text-emerald-800 dark:bg-slate-900/40 dark:text-emerald-400 p-3 rounded-lg text-[11px] font-bold flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{uploadSuccessMessage}</span>
              </div>
            )}

            {/* Error message if failed */}
            {checkoutError && (
              <div className="bg-rose-50/50 border border-rose-500 text-rose-800 dark:bg-slate-900/40 dark:text-rose-400 p-3 rounded-lg text-[11px] font-bold flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{checkoutError}</span>
              </div>
            )}

            {/* Order Checkout pricing summary */}
            <div className="border-t border-gray-100 dark:border-slate-850 pt-4 space-y-2">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Subtotal ({itemsCount} items)</span>
                <span>रु {subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Buy 2 get 1 Promo discount</span>
                  <span>-रु {discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Standard Delivery (Nepal)</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between border-t border-gray-100 dark:border-slate-850 pt-3 text-base font-extrabold">
                <span>Order Total</span>
                <span className="text-blue-600 dark:text-blue-400">रु {finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-emerald-500/10 flex items-center justify-center space-x-2 text-sm cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{isUploading ? "Uploading Form..." : "Checkout via Viber / WhatsApp"}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </form>

          <p className="text-[10px] text-slate-400 text-center">
            Clicking checkout automatically uploads your prescription file securely, constructs your item receipt and launches WhatsApp or Viber chat directly with our store owner, Abdullah Muslim. No logins or credit cards needed!
          </p>
        </div>
      </div>
    </div>
  );
}
