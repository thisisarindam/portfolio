import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Playfair_Display } from "next/font/google";
import EditorialCursor from "@/components/EditorialCursor";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Arindam Maity — Apparel Graphic Designer & Print Development",
    template: "%s — Arindam Maity",
  },
  description:
    "Apparel graphic design portfolio of Arindam Maity (Kolkata, India): garment graphics, menswear artwork, textile prints, CAD mockups, spot-colour separation and practical AI-assisted workflow prototyping.",
  keywords: [
    "Apparel Graphic Designer",
    "Menswear Graphic Design",
    "Textile Print Design",
    "CAD Mockups",
    "Spot-Colour Separation",
    "Production-Ready Artwork",
    "CorelDRAW",
    "Adobe Illustrator",
    "Kolkata Apparel Designer",
    "Arindam Maity",
  ],
  openGraph: {
    title: "Arindam Maity — Apparel Graphic Designer",
    description:
      "Garment graphics, textile prints, CAD mockups, colour separation and practical AI integration for apparel workflows.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arindam Maity — Apparel Graphic Designer",
    description:
      "Garment graphics, textile prints, production-ready artwork and AI-assisted workflow prototyping.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <EditorialCursor />
        {children}
      </body>
    </html>
  );
}
