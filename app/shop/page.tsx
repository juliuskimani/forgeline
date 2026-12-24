import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "./shop-client";
import { getStrapiCatalog } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Shop All Designs",
};

export default async function ShopPage() {
  const { products, categories } = await getStrapiCatalog();

  return (
    <main className="min-h-[70vh]">
      <Suspense fallback={null}>
        <ShopClient products={products} categories={categories} />
      </Suspense>
    </main>
  );
}
