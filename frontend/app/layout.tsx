import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { Toaster } from "sonner";
import OrganizationSchema from "@/components/seo/OrganizationSchema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Hasu Creations - Handmade Sustainable Unique",
    template: "%s | Hasu Creations",
  },
  description: "Discover unique handmade creations. Sustainable, artisanal products crafted with love. Shop our exclusive collection of handcrafted items.",
  keywords: ["handmade", "sustainable", "artisanal", "unique", "crafts", "handcrafted"],
  authors: [{ name: "Hasu Creations" }],
  creator: "Hasu Creations",
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://hasu-creations.vercel.app",
    title: "Hasu Creations - Handmade Sustainable Unique",
    description: "Discover unique handmade creations. Sustainable, artisanal products crafted with love.",
    siteName: "Hasu Creations",
    images: [{
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Hasu Creations",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasu Creations - Handmade Sustainable Unique",
    description: "Discover unique handmade creations. Sustainable, artisanal products crafted with love.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <OrganizationSchema />
      </head>
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                <Navbar />
                {children}
                <Footer />
                <Toaster position="top-right" richColors />
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
