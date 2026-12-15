import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart | New Optic Corner",
  description: "Review your New Optic Corner shopping cart.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: false, noarchive: true },
};

export default function CartLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
