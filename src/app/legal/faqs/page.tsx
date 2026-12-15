import React from "react";
import { HelpCircle, Sparkles } from "lucide-react";

export default function FAQsPage() {
  const faqs = [
    {
      q: "Where is New Optic Corner located?",
      a: "Our physical retail operations and optical laboratory partnerships are based in Kathmandu, Nepal. We ship directly across Kathmandu Valley and deliver to other key cities and districts of Nepal.",
    },
    {
      q: "How does the Buy 2 Get 1 Free offer work?",
      a: "When you add any 2 sunglasses or prescription frames to your shopping cart, you become eligible for a 3rd pair of sunglasses completely for FREE! During checkout, the discount is processed instantly.",
    },
    {
      q: "Can I get prescription lenses fitted in my Sunglasses?",
      a: "Yes! If you find a sunglasses frame you love but want it customized with your specific near or far-sighted power prescription, specify this in the Custom Prescription input field during cart checkout.",
    },
    {
      q: "How do I checkout? Do you require a credit card?",
      a: "We do not require credit cards online. Simply review your cart, fill in your delivery details, and click the WhatsApp Checkout button. This constructs a summary receipt and launches a direct chat with our manager, Abdullah Muslim, to finalize cash-on-delivery or local banking transfers.",
    },
    {
      q: "What are Bluecut lenses?",
      a: "Bluecut lenses are anti-radiation lenses designed specifically for heavy smartphone and computer monitor users. They block harmful blue-violet light rays, drastically reducing migraine occurrence and macular sleep cycle disruption.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[var(--noc-brand)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Instant Answers</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Frequently Asked Questions (FAQs)</h1>
        <p className="text-[var(--noc-muted)] max-w-xl mx-auto text-sm leading-relaxed">
          Got questions about prescription customization, delivery timelines, or payment methods? Find quick clarifications below.
        </p>
      </div>

      <div className="space-y-6">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="noc-surface p-6 space-y-2.5"
          >
            <h3 className="font-extrabold text-base text-[var(--noc-ink)] flex items-start space-x-2">
              <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <span>{faq.q}</span>
            </h3>
            <p className="text-sm text-[var(--noc-ink-soft)] leading-relaxed pl-7">
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
