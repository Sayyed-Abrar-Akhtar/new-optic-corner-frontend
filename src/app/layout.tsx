import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "New Optic Corner - Premium Eyewear & Prescription Glasses Online Nepal",
  description: "Buy latest high-quality Sunglasses, Power Glasses, Contact Lenses, Bluecut lenses, and optical frames in Nepal at factory direct prices with free prescription lens customization.",
  metadataBase: new URL("https://www.newopticcorner.com.np"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "New Optic Corner",
    "Spectacles Nepal",
    "Buy Sunglasses online Nepal",
    "Prescription Glasses Kathmandu",
    "Contact lens shop Nepal",
    "Bluecut glass Price Nepal",
    "Optical shop near me",
  ],
  openGraph: {
    title: "New Optic Corner - Premium Eyewear & Prescription Glasses",
    description: "Factory direct high-quality optical frames, prescription lenses, custom sunglasses and premium contact lenses in Nepal.",
    url: "https://www.newopticcorner.com.np",
    siteName: "New Optic Corner",
    locale: "en_NP",
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.newopticcorner.com.np/#organization",
  name: "New Optic Corner",
  url: "https://www.newopticcorner.com.np",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.newopticcorner.com.np/#website",
  name: "New Optic Corner",
  url: "https://www.newopticcorner.com.np",
  publisher: { "@id": "https://www.newopticcorner.com.np/#organization" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
