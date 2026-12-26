import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Package } from "lucide-react";
import { products, getProduct } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} | MOR Storage`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main className="bg-white text-[#171713]">
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-black">
          <ArrowLeft size={16} /> Back to collection
        </Link>
      </div>
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {product.gallery.map((image, index) => (
            <div key={image + index} className={`relative overflow-hidden bg-white ${index === 0 ? "aspect-[4/5] sm:col-span-2" : "aspect-square"}`}>
              <Image src={image} alt={`${product.name} view ${index + 1}`} fill sizes="(max-width: 1024px) 100vw, 65vw" className="object-cover" priority={index === 0} />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-number">{product.category === "standard" ? "Standard box" : "Modified box"} · {product.size}</p>
          <h1 className="mt-5 font-display text-5xl leading-none tracking-tight">{product.name}</h1>
          <p className="mt-6 text-2xl">${product.price} <span className="text-sm text-zinc-500">sample price</span></p>
          <p className="mt-8 leading-7 text-zinc-600">{product.description}</p>
          <div className="mt-8 grid grid-cols-2 border-y border-black/15 py-5">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">Dimensions</p>
              <p className="mt-2 text-sm">{product.dimensions}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">Sample inventory</p>
              <p className="mt-2 text-sm">{product.inventory} available</p>
            </div>
          </div>
          <ul className="mt-8 grid gap-4">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm"><Check size={17} /> {feature}</li>
            ))}
          </ul>
          <Link href="/contact" className="button-dark mt-10 flex w-full items-center justify-center gap-3">
            <Package size={18} /> Inquire about this box
          </Link>
          <p className="mt-4 text-center text-xs text-zinc-500">No checkout or payment is connected in this Phase 1 catalogue.</p>
        </div>
      </section>
    </main>
  );
}
