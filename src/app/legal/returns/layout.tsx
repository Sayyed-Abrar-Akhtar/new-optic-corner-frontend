import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns and Exchanges | New Optic Corner",
  description: "Review the returns and exchange information for eyewear orders from New Optic Corner in Nepal.",
  alternates: { canonical: "/legal/returns" },
};

export default function ReturnsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
