import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | New Optic Corner",
  description: "Read the terms and conditions for browsing and ordering eyewear from New Optic Corner in Nepal.",
  alternates: { canonical: "/legal/terms_and_conditions" },
};

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
