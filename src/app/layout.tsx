import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ciao | Cafe Bar Gelateria",
  description: "Authentic Italian cafe, bar, and gelateria in Catania, Italy. Experience the best gelato, espresso, and aperitivo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth antialiased bg-primary text-secondary`}
    >
      <body className="min-h-full flex flex-col font-sans bg-primary overflow-x-hidden">{children}</body>
    </html>
  );
}
