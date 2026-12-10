"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Eye, Lock } from "lucide-react";
import {
  formatDescription,
  getCategory,
  isPurchasable,
  type Product,
} from "@/lib/demo-data";
import { useCart } from "./cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const category = getCategory(product.categoryId);
  const purchasable = isPurchasable(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_16px_40px_-12px_rgba(249,115,22,0.25)]">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover saturate-[0.6] transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1120]/60 to-transparent" />
        <span className="absolute left-3 top-3 rounded-md bg-black/70 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-300 backdrop-blur">
          Demo design
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {category && (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-orange-400/80">
            {category.name}
          </p>
        )}
        <div className="mb-2 flex flex-wrap gap-1.5">
          {product.formats.slice(0, 5).map((f) => (
            <span
              key={f}
              title={formatDescription[f] ?? f}
              className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-300"
            >
              {f}
            </span>
          ))}
        </div>
        <h3 className="text-base font-semibold leading-snug text-white">
          <Link
            href={`/product/${product.slug}`}
            className="hover:text-orange-400"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-neutral-400">
          {product.shortDescription}
        </p>

        {product.material && (
          <p className="mt-2 text-xs text-neutral-500">
            Material: <span className="text-neutral-400">{product.material}</span>
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-lg font-bold text-white">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-[11px] uppercase tracking-wider text-neutral-500">
              {product.reference}
            </span>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 text-sm font-medium text-neutral-200 transition-colors hover:border-orange-500/50 hover:text-white"
            >
              <Eye className="h-4 w-4" />
              View Product
            </Link>
            {purchasable ? (
              <button
                onClick={() =>
                  addItem({
                    slug: product.slug,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  })
                }
                className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange-500 text-sm font-semibold text-white transition-colors hover:bg-orange-400"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
            ) : (
              <span
                title="Demo product — purchasing enabled once a production package is uploaded"
                className="flex h-10 flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] text-sm font-semibold text-neutral-600"
              >
                <Lock className="h-3.5 w-3.5" />
                Demo
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
