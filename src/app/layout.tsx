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
  title: {
    default: "New Optic Corner | Eyewear & Optical Store in Nepal",
    template: "%s | New Optic Corner",
  },
  description: "Explore sunglasses, prescription frames, bluecut lenses and contact lenses at New Optic Corner. Browse optical essentials in Nepal and contact us for order support.",
  metadataBase: new URL("https://www.newopticcorner.com.np"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/brand/noc-mark.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/brand/noc-mark.svg", type: "image/svg+xml" }],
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
    title: "New Optic Corner | Eyewear & Optical Store in Nepal",
    description: "See clearly. Look confidently. Explore sunglasses, prescription frames, bluecut lenses and contact lenses.",
    url: "https://www.newopticcorner.com.np",
    siteName: "New Optic Corner",
    locale: "en_NP",
    type: "website",
    images: [{ url: "/images/noc-social-card.svg", width: 1200, height: 630, alt: "New Optic Corner — eyewear and optical essentials in Nepal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Optic Corner | Eyewear & Optical Store in Nepal",
    description: "See clearly. Look confidently. Explore eyewear at New Optic Corner.",
    images: ["/images/noc-social-card.svg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.newopticcorner.com.np/#organization",
  name: "New Optic Corner",
  url: "https://www.newopticcorner.com.np",
  logo: "https://www.newopticcorner.com.np/brand/noc-mark.svg",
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
    <html lang="en" className={geistSans.variable + " " + geistMono.variable + " h-full antialiased"} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { var t = localStorage.getItem("noc_theme"); var d = t === "dark" || (t !== "light" && matchMedia("(prefers-color-scheme: dark)").matches); document.documentElement.classList.toggle("dark", d); document.documentElement.dataset.theme = d ? "dark" : "light"; document.documentElement.style.colorScheme = d ? "dark" : "light"; } catch (_) {}`,
          }}
        />
      </head>
      <body className="noc-page min-h-full flex flex-col">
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
