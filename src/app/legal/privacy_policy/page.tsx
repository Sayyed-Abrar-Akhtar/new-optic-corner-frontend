import React from "react";
import { ShieldAlert, Sparkles } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Security & Standards</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
          How we handle, safeguard, and process your prescription data, local logs, and billing details securely.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          At <strong>New Optic Corner</strong>, your privacy and physical optical health are our absolute priority. This document outlines the data collection principles and security standards governing our modern web layout.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">1. Information We Collect</h3>
        <p>
          We collect essential customer parameters to correctly craft and deliver customized medical spectacles. This includes name, delivery address, phone, and specific prescription measurements (such as sphere, cylinder, axis, and pupillary distance).
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">2. Local Storage Usage</h3>
        <p>
          This website utilizes local storage (`localStorage`) to temporarily remember products inserted inside your shopping cart. This ensures that when you reload your browser, your cart items are retained. No permanent trackers or cross-site advertisement cookies are loaded.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">3. Direct Chat Routing (WhatsApp/Viber)</h3>
        <p>
          To maintain utmost simplicity and safeguard financial details, New Optic Corner does not ask for or store credit cards on our servers. When checking out, order logs are converted to rich formatting and securely routed via official WhatsApp APIs straight to our store manager, Abdullah Muslim.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">4. Underage Data</h3>
        <p>
          Our services do not intentionally market to children under 13. Sizing for junior eyewear and customized prescriptions must be provided directly by parents or official guardians.
        </p>
      </div>

      <div className="border border-indigo-150 bg-indigo-50/40 dark:bg-slate-900 p-6 rounded-2xl flex items-start space-x-3 text-xs text-indigo-800 dark:text-indigo-400">
        <ShieldAlert className="w-5 h-5 shrink-0" />
        <p className="leading-relaxed">
          By utilizing the New Optic Corner web system and contacting our certified optical support on WhatsApp or Viber, you agree to the processing of your local cart parameters to assemble your glasses correctly.
        </p>
      </div>
    </div>
  );
}
