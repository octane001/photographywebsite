import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Figtree, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Aryan Mehta | Photographer & Videographer",
  description:
    "Editorial photography and cinematic films by Aryan Mehta in Mumbai, India.",
  openGraph: {
    title: "Aryan Mehta | Photographer & Videographer",
    description:
      "Capturing light. Telling stories. Editorial photography and cinematic films in Mumbai.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=85&w=1600",
        width: 1600,
        height: 900,
        alt: "Photographer holding a camera in soft natural light"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
