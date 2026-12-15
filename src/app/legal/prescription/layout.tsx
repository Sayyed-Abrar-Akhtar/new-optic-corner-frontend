import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prescription Guide | New Optic Corner",
  description: "Learn how to read and submit your eyeglass prescription when ordering from New Optic Corner.",
  alternates: { canonical: "/legal/prescription" },
};

export default function PrescriptionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
