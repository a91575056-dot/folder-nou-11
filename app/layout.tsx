import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"]
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Everpine Cabins | Luxury Cabin Retreats in the Heart of the Mountains",
  description:
    "Everpine Cabins offers premium mountain cabin stays in Aspen Ridge, Colorado with private hot tubs, forest views, spa comforts, and curated local experiences.",
  metadataBase: new URL("https://everpinecabins.com"),
  openGraph: {
    title: "Everpine Cabins",
    description:
      "Luxury cabin retreats in Aspen Ridge, Colorado. Romantic escapes, family stays, and serene mountain living.",
    url: "https://everpinecabins.com",
    siteName: "Everpine Cabins",
    images: [
      {
        url: "https://source.unsplash.com/1600x900/?luxury,mountain,cabin,forest",
        width: 1600,
        height: 900,
        alt: "Everpine luxury mountain cabin"
      }
    ],
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>{children}</body>
    </html>
  );
}

