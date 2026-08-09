import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CartProvider } from "@/context/CartContext";
import { AppShell } from "@/components/layout/AppShell";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HOMIE IMAGE STUDIO | Photography • Portraits • Prints • Video • Creative Visuals",
  description: "A premium cinematic photography studio and e-commerce storefront for fine art prints, portraits, destination weddings, and 4K films. Stories, Framed Forever.",
  keywords: [
    "Homie Image Studio",
    "Photography Studio",
    "Fine Art Prints",
    "Portrait Photography",
    "Destination Wedding Photographer",
    "Cinematic Film",
    "Archival Prints",
    "Hasselblad Medium Format",
    "Leica Photography",
  ],
  authors: [{ name: "Homie Image Studio" }],
  openGraph: {
    title: "HOMIE IMAGE STUDIO | Stories, Framed Forever",
    description: "Photography and films crafted to make moments live beyond the moment. Premium fine art prints, portraits, and weddings.",
    url: "https://homieimagestudio.com",
    siteName: "Homie Image Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85",
        width: 1600,
        height: 1067,
        alt: "Homie Image Studio Fine Art Photography",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HOMIE IMAGE STUDIO | Stories, Framed Forever",
    description: "Photography and films crafted to make moments live beyond the moment.",
    images: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} bg-[#0B0B0B] text-[#FAF9F6] antialiased selection:bg-[#C6A66B] selection:text-[#0B0B0B]`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#0B0B0B] text-[#FAF9F6]">
        <AuthProvider>
          <CurrencyProvider>
            <WishlistProvider>
              <CartProvider>
                <AppShell>
                  {children}
                </AppShell>
              </CartProvider>
            </WishlistProvider>
          </CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
