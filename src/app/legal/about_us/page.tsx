import React from "react";
import { Compass, ShieldCheck, Mail, MapPin, Sparkles } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Journey</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">About New Optic Corner</h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
          Bringing premium precision optics, customized prescription glasses, and leading eyewear brands directly to Nepal since 2011.
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          New Optic Corner is a trusted optical retail brand and eye care provider located in Kathmandu, Nepal. Our main mission is to make premium, doctor-approved prescription glasses and stylish high-performance sunglasses affordable to everyone across the country.
        </p>
        <p>
          With no middlemen overhead or excessive retail space margins, we craft our prescription lenses using advanced equipment in specialized laboratories, sourcing top-tier frame shapes directly from the factory. We pass maximum savings straight to you, ensuring premium ocular wellness and aesthetic confidence without the high prices.
        </p>

        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 pt-4">Why Choose Us?</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Direct From Factory Prices:</strong> We keep prices fully transparent and accessible without compromising on lens raw materials or anti-reflective coating thickness.</li>
          <li><strong>High-Quality Certified Polymers:</strong> Every pair of single-vision, bifocal, bluecut, or progressive lenses we mount undergoes multiple accuracy inspections matching your exact medical prescription.</li>
          <li><strong>Professional Support:</strong> Led directly by owner <strong>Abdullah Muslim</strong>, our qualified optical team assists you via phone, Viber, and WhatsApp with sizing recommendations, prescription transcriptions, and frame shape matching.</li>
          <li><strong>Free Shipping in Nepal:</strong> Enjoy secure local logistics and quick doorstep deliveries across all key cities and regions of Nepal.</li>
        </ul>
      </div>

      <div className="bg-slate-100 dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-8 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-500">
        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-slate-50 text-sm">Store Information</h4>
          <p className="flex items-start space-x-2">
            <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <span>New Optic Corner, Kathmandu, Nepal</span>
          </p>
          <p className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-blue-500 shrink-0" />
            <span>Store Owner: Abdullah Muslim</span>
          </p>
          <p className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>FDA & ISO Standard Optical Lab Partnerships</span>
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-slate-50 text-sm">Direct Contacts</h4>
          <p className="font-semibold text-slate-700 dark:text-slate-300">Viber / WhatsApp: +977 9863589786</p>
          <p className="font-semibold text-slate-700 dark:text-slate-300">Mobile Support: +977 9849146927</p>
          <p className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-blue-500 shrink-0" />
            <span>support@newopticcorner.com.np</span>
          </p>
        </div>
      </div>
    </div>
  );
}
