import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sunglasses in Nepal | New Optic Corner",
  description: "Discover stylish sunglasses at New Optic Corner. Browse frame designs, compare prices and find everyday eyewear in Nepal.",
  alternates: { canonical: "/sunglasses" },
};

export default function SunglassesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
