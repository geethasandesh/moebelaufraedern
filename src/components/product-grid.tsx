"use client";

import { useMemo, useState } from "react";
import { products, type ProductCategory, type ProductSize } from "@/data/products";
import { ProductCard } from "./product-card";

type CategoryFilter = "all" | ProductCategory;
type SizeFilter = "all" | ProductSize;

export function ProductGrid() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [size, setSize] = useState<SizeFilter>("all");

  const filtered = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "all" || product.category === category) &&
          (size === "all" || product.size === size),
      ),
    [category, size],
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 border-y border-black/15 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" aria-label="Filter by product type">
          {(["all", "standard", "modified"] as CategoryFilter[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.12em] transition ${category === value ? "bg-[#171713] text-[#f7f5f1]" : "border border-black/20 hover:border-black"}`}
            >
              {value === "all" ? "All boxes" : value}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-zinc-500">
          Size
          <select
            value={size}
            onChange={(event) => setSize(event.target.value as SizeFilter)}
            className="border border-black/20 bg-white px-4 py-2.5 text-sm normal-case tracking-normal text-black outline-none focus:border-black"
          >
            <option value="all">All sizes</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
            <option value="XL">XL</option>
          </select>
        </label>
      </div>
      <p className="mb-6 text-sm text-[#77746d]" aria-live="polite">
        Showing {filtered.length} of {products.length} sample products
      </p>
      {filtered.length > 0 ? (
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="border border-zinc-200 py-24 text-center">
          <p className="font-display text-2xl">No matching sample boxes.</p>
          <button type="button" onClick={() => { setCategory("all"); setSize("all"); }} className="mt-5 text-sm underline underline-offset-4">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
