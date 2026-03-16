import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Toaster } from "sonner";
import { MotionConfig } from "framer-motion";

export const metadata: Metadata = {
  title: "Blueprint Plaza LDN | Sport. Media. Culture. Community.",
  description: "At Blueprint Plaza LDN, we harness the power of sport and creativity to build futures, blending professional media spaces with youth development and community action.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased font-sans bg-background text-foreground flex flex-col min-h-screen`}
        suppressHydrationWarning
      >
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>
            <SkipToContent />
            <Navbar />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <Toaster position="bottom-right" theme="dark" richColors />
          </SmoothScrollProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
