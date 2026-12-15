import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About New Optic Corner | Eyewear in Nepal",
  description: "Learn about New Optic Corner and our eyewear catalogue, prescription options and customer service in Nepal.",
  alternates: { canonical: "/legal/about_us" },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
