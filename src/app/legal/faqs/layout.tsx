import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eyewear Shopping FAQs | New Optic Corner Nepal",
  description: "Answers about eyewear, prescription customization, delivery, payment and ordering from New Optic Corner in Nepal.",
  alternates: { canonical: "/legal/faqs" },
};

export default function FAQsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
