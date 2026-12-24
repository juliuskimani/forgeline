"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, ArrowUpDown } from "lucide-react";
import {
  formatDescription,
  type Category,
} from "@/lib/demo-data";
import type { CatalogProduct } from "@/lib/strapi";
import { ProductCard } from "@/components/cart/product-card";

type SortKey = "featured" | "price-low" | "price-high" | "name";

const sortLabels: Record<SortKey, string> = {
  featured: "Featured first",
  "price-low": "Price: low to high",
  "price-high": "Price: high to low",
  name: "Name: A to Z",
};

export function ShopClient({
  products,
  categories,
}: {
  products: CatalogProduct[];
  categories: Category[];
}) {
  const params = useSearchParams();
  const initialCategory = params.get("category") ?? "all";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [formatFilter, setFormatFilter] = useState<string | "all">("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const allFormats = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.formats))).sort(),
    [products]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = products.filter((p) => {
      const matchesCategory =
        category === "all" || p.categoryId === category;

      const matchesFormat =
        formatFilter === "all" || p.formats.includes(formatFilter);

      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);

      return matchesCategory && matchesFormat && matchesQuery;
    });

    switch (sort) {
      case "price-low":
        return result.sort((a, b) => a.price - b.price);
      case "price-high":
        return result.sort((a, b) => b.price - a.price);
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return result.sort(
          (a, b) => Number(b.featured) - Number(a.featured)
        );
    }
  }, [products, query, category, formatFilter, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Shop All Designs
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-neutral-400 sm:text-base">
          Downloadable sheet-metal engineering packages.
        </p>
      </header>

      {/* Search + sort */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search designs…"
            className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-neutral-500" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-11 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white focus:border-orange-500/60 focus:outline-none"
          >
            {(Object.keys(sortLabels) as SortKey[]).map((k) => (
              <option key={k} value={k} className="bg-[#0d1526]">
                {sortLabels[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category filters */}
      <div className="mb-4 flex flex-wrap gap-2">
        <FilterChip
          active={category === "all"}
          onClick={() => setCategory("all")}
          label="All Categories"
        />

        {categories.map((c) => (
          <FilterChip
            key={c.id}
            active={category === c.id}
            onClick={() => setCategory(c.id)}
            label={c.name}
          />
        ))}
      </div>

      {/* Format filters */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
          Format:
        </span>

        <FilterChip
          active={formatFilter === "all"}
          onClick={() => setFormatFilter("all")}
          label="All"
          compact
        />

        {allFormats.map((f) => (
          <FilterChip
            key={f}
            active={formatFilter === f}
            onClick={() => setFormatFilter(f)}
            label={f}
            title={formatDescription[f] ?? f}
            compact
          />
        ))}
      </div>

      {/* Result count */}
      <p className="mb-5 text-sm text-neutral-500">
        {filtered.length} {filtered.length === 1 ? "design" : "designs"} found
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] py-16 text-center">
          <p className="font-medium text-neutral-300">No designs found</p>
          <p className="mt-1 text-sm text-neutral-500">
            Try a different search term, category or format filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
  <ProductCard
    key={p.slug}
    product={p}
    category={categories.find((c) => c.id === p.categoryId)}
  />
))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  compact,
  title,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  compact?: boolean;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`rounded-full text-xs font-semibold transition-colors ${
        compact ? "h-8 px-3" : "h-9 px-4"
      } ${
        active
          ? "bg-orange-500 text-white"
          : "border border-white/15 text-neutral-300 hover:border-orange-500/50 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}
