import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-context";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Navbar } from "@/components/cart/navbar";
import { AuthProvider } from "@/components/auth/auth-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "ForgeLine Engineering — Sheet-Metal Design Marketplace",
    template: "%s | ForgeLine Engineering",
  },
  description:
    "Professional sheet-metal designs and complete production files, engineered to take your ideas from CAD to the workshop floor.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0a1120] text-white antialiased`}>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            {children}
            <CartDrawer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
