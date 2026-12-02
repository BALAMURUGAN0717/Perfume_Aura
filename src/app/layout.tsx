import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { AssetPreloader } from "@/components/AssetPreloader";

export const metadata: Metadata = {
  title: "MAISON AURA — Haute Parfumerie & Sculpted Glass",
  description:
    "An immersive luxury fragrance experience by MAISON AURA. Six signature olfactory compositions suspended in architectural crystal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=JetBrains+Mono:wght@300;400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/bottles/hero-opening.jpg"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/bottles/hero-middle.jpg"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/bottles/hero-final.jpg"
        />
      </head>
      <body className="bg-[#080b12] text-[#f4f6fa] antialiased selection:bg-[#1f51ff]/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-black"
        >
          Skip to main content
        </a>
        <AssetPreloader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
