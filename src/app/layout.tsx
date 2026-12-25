import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arindam Maity — Apparel Graphic Designer & AI Integration",
  description:
    "Apparel graphic design, textile print development, vector artwork and AI-assisted workflow prototyping. Portfolio of Arindam Maity, Kolkata, India.",
  openGraph: {
    title: "Arindam Maity — Apparel Graphic Designer",
    description:
      "Garment graphics, textile prints, production-ready artwork and practical AI integration.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
