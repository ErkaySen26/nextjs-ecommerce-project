import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import CartProvider from "@/provider/CartProvider";
import AuthProvider from "@/provider/AuthProvider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Burada.com - En İyi Teknoloji Ürünleri",
  description:
    "En yeni teknoloji ürünleri, en uygun fiyatlarla. Güvenli alışveriş, hızlı teslimat ve ücretsiz kargo fırsatları.",
  keywords: "e-ticaret, teknoloji, elektronik, telefon, bilgisayar",
  authors: [{ name: "Burada.com" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Toaster position="top-right" reverseOrder={false} />
        <AuthProvider>
          <CartProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
