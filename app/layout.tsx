import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "VÉRDE — Contemporary Dessert House",
    template: "%s — VÉRDE",
  },

  description:
    "VÉRDE is a fictional contemporary dessert house exploring flavour, texture and visual expression.",

  keywords: [
    "VÉRDE",
    "dessert",
    "pastry",
    "contemporary dessert",
    "dessert house",
  ],

  authors: [
    {
      name: "VÉRDE",
    },
  ],

  openGraph: {
    title: "VÉRDE — Contemporary Dessert House",
    description:
      "A contemporary dessert experience shaped by flavour, texture and curiosity.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
