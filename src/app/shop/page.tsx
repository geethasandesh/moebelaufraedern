import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";

export const metadata: Metadata = {
  title: "Shop Wheeled Storage Boxes",
  description: "Browse Standard and Modified wheeled storage boxes in Small, Medium, Large and XL sizes.",
};

export default function ShopPage() {
  return (
    <main className="bg-white text-[#171713]">
      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <p className="section-number">The collection · One family</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          One box.<br /><em>Four sizes.</em>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-7 text-zinc-600">
          Explore Standard and Modified variations of the same wheeled storage
          system. Prices, dimensions and inventory shown here are illustrative.
        </p>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
        <ProductGrid />
      </section>
    </main>
  );
}
