import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "./shop-client";

export const metadata: Metadata = {
  title: "Shop All Designs",
};

export default function ShopPage() {
  return (
    <main className="min-h-[70vh]">
      <Suspense fallback={null}>
        <ShopClient />
      </Suspense>
    </main>
  );
}
