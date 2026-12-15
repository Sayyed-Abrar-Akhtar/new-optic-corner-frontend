import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Lenses in Nepal | New Optic Corner",
  description: "Browse daily, monthly and specialty contact lenses at New Optic Corner. Explore available lens options and prices in Nepal.",
  alternates: { canonical: "/contact-lens" },
};

export default function ContactLensLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
