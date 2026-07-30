import React from "react";
import { HelpCircle, Sparkles } from "lucide-react";

export default function ReturnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Fulfillment Guarantees</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Returns and Exchanges</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
          How we handle product returns, prescription replacements, frame exchanges, and refunds.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          At <strong>New Optic Corner</strong>, our main priority is that you see perfectly. We stand firmly behind the durability of our premium optical frames and prescription accuracy.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">1. Customized Prescription Lenses</h3>
        <p>
          Corrective power lenses are custom manufactured to fit your unique medical prescription coordinates. Consequently, we cannot offer cash refunds on prescription lenses. However, if there is an accuracy error on our laboratory&apos;s part, we will swap and fit the corrective lenses with a correct new pair completely for free!
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">2. Non-Prescription Frames & Sunglasses</h3>
        <p>
          If your selected sunglasses or standard non-customized frames do not fit comfortably on your face, you may request an exchange for another shape or model within <strong>7 days</strong> of delivery. The item must remain unworn, unscratched, and in its original retail pouch and packaging.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">3. Repair & Adjustment Services</h3>
        <p>
          Did you loose a micro-screw or bend an arm temple on your glasses? Bring them to our laboratory partnership shops in Kathmandu or mail them to us. We undertake micro-hinge replacements, nose pad refittings, and loose lens corrections.
        </p>
      </div>

      <div className="border border-blue-100 bg-blue-50/40 dark:bg-slate-900 p-6 rounded-2xl flex items-start space-x-3 text-xs text-blue-800 dark:text-blue-400">
        <HelpCircle className="w-5 h-5 shrink-0" />
        <p className="leading-relaxed">
          Need an exchange or direct fitting adjustment? Contact store manager <strong>Abdullah Muslim</strong> via WhatsApp/Viber (+977 9863589786) with photos of your glasses to arrange immediate assistance.
        </p>
      </div>
    </div>
  );
}
