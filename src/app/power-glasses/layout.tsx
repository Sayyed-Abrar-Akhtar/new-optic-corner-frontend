import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prescription Power Glasses in Nepal | New Optic Corner",
  description: "Shop prescription eyeglass frames in Nepal. Browse frame shapes, compare prices and choose glasses for your prescription at New Optic Corner.",
  alternates: { canonical: "/power-glasses" },
};

export default function PowerGlassesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
