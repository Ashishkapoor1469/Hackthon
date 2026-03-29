import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileTabBar from "@/components/MobileTabBar";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import BG from "@/components/backgroundimages";

const inter = Inter({ subsets: ["latin"], display: 'swap' });

export const metadata: Metadata = {
  title: "Digital Mandi - Direct Farm to Customer",
  description: "Buy fresh produce directly from farmers with no middlemen.",
};

export const viewport: Viewport = {
  themeColor: "#15803d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <LanguageProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-grow max-w-5xl mx-auto w-full">{children}</main>
            <BG/>
            <Footer />
            <MobileTabBar />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
