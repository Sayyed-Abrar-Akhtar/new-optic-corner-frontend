import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bluecut Glasses & Lenses in Nepal | New Optic Corner",
  description: "Explore bluecut glasses and blue-light filter lenses in Nepal. Compare frame styles, prices and lens options at New Optic Corner.",
  alternates: { canonical: "/bluecut" },
};

export default function BluecutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
