import React from "react";
import { Scale, Sparkles } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Terms and Conditions</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
          The legal guidelines, accuracy liabilities, and purchase rules governing order fulfillment in Nepal.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          Welcome to <strong>New Optic Corner</strong>. These Terms and Conditions constitute a legally binding agreement made between you and New Optic Corner concerning your access to and use of our modern web catalog.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">1. Prescription Accuracy Responsibility</h3>
        <p>
          By checking out customized power glasses, you certify that you have supplied genuine, valid, and current prescription details issued by a certified ophthalmic professional. New Optic Corner is not liable for vision discomfort caused by inaccurate values inputted during checkout.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">2. Order Placement & Chat Agreement</h3>
        <p>
          All direct purchases are arranged through secure WhatsApp / Viber communications. An order is finalized only when payment terms and delivery dispatch locations are validated and confirmed explicitly by our sales coordinators.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">3. Promotions & Discounts</h3>
        <p>
          Our <strong>Buy 2 Get 1 Free Sunglasses</strong> promotion applies automatically to non-prescription sunglasses currently in stock. Free promotional items cannot be custom-fit with corrective power lenses unless separate lens custom manufacturing fee options are formally accepted.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">4. Limitation of Liability</h3>
        <p>
          New Optic Corner and its management, including owner Abdullah Muslim, shall not be held liable for any indirect, subsequent, or incidental physical damages arising from improper frame usage, extreme sport wear breakage, or outdated medical lens parameters.
        </p>
      </div>

      <div className="border border-slate-200 bg-slate-100 dark:bg-slate-900 dark:border-slate-800 p-6 rounded-2xl flex items-start space-x-3 text-xs text-slate-500">
        <Scale className="w-5 h-5 shrink-0 text-blue-500" />
        <p className="leading-relaxed">
          These terms shall be governed by and constructed in accordance with the prevailing consumer protection and medical retail laws of Kathmandu, Nepal.
        </p>
      </div>
    </div>
  );
}
