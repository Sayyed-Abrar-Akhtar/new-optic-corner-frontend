import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | New Optic Corner",
  description: "Learn how New Optic Corner handles information submitted when you browse the website or place an eyewear order.",
  alternates: { canonical: "/legal/privacy_policy" },
};

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
