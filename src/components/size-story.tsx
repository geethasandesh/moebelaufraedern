"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { products, type ProductSize } from "@/data/products";

const sizes: Array<{ name: ProductSize; capacity: string; use: string }> = [
  { name: "Small", capacity: "Compact", use: "For desks, tools and daily essentials" },
  { name: "Medium", capacity: "Versatile", use: "For a studio, closet or shared room" },
  { name: "Large", capacity: "High capacity", use: "For equipment, collections and supplies" },
  { name: "XL", capacity: "Maximum", use: "For workshops and demanding spaces" },
];

export function SizeStory() {
  const [selected, setSelected] = useState<ProductSize>("Medium");
  const current = sizes.find((size) => size.name === selected) ?? sizes[1];
  const standard = products.find(
    (product) => product.category === "standard" && product.size === selected,
  );
  const modified = products.find(
    (product) => product.category === "modified" && product.size === selected,
  );

  return (
    <section id="sizes" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="section-number">01 · The sizes</p>
            <h2 className="mt-5 max-w-xl font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl">
              Which box fits <em>your room?</em>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[#67655f] lg:justify-self-end">
            Four sizes, one unmistakable silhouette. Select a size to see the
            dimensions, capacity and Standard / Modified starting points.
          </p>
        </div>

        <div className="mt-16 border-y border-black/15">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {sizes.map((size, index) => (
              <button
                key={size.name}
                type="button"
                onClick={() => setSelected(size.name)}
                className={`group relative min-h-32 border-black/15 px-5 py-6 text-left transition sm:min-h-40 sm:px-7 ${
                  index % 2 === 0 ? "border-r" : ""
                } ${index < 2 ? "border-b lg:border-b-0" : ""} ${
                  index < 3 ? "lg:border-r" : ""
                } ${                selected === size.name ? "bg-white" : "hover:bg-black/[0.035]"}`}
                aria-pressed={selected === size.name}
              >
                <span className="block text-xs uppercase tracking-[0.16em] text-[#77746d]">
                  {size.capacity}
                </span>
                <span className="mt-8 block font-display text-3xl sm:text-4xl">
                  {size.name}
                </span>
                <span className="mt-3 block max-w-[16rem] text-sm leading-5 text-[#67655f]">
                  {size.use}
                </span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid gap-8 pt-12 lg:grid-cols-[1fr_1fr]"
          >
            <div className="relative min-h-[390px] overflow-hidden bg-white sm:min-h-[520px]">
              {standard && (
                <Image
                  src={standard.image}
                  alt={`${standard.name} wheeled storage box`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              <span className="absolute left-5 top-5 bg-white px-3 py-2 text-[10px] uppercase tracking-[0.16em]">
                Standard · {selected}
              </span>
            </div>
            <div className="flex flex-col justify-between border-t border-black/15 py-8 lg:border-t-0 lg:border-l lg:px-12 lg:py-4">
              <div>
                <p className="section-number">{current.capacity}</p>
                <h3 className="mt-5 font-display text-4xl sm:text-5xl">
                  {selected} / Standard
                </h3>
                <p className="mt-6 max-w-lg text-base leading-7 text-[#67655f]">
                  The original wheeled box, with a clean reinforced shell,
                  locking casters and a composed industrial silhouette.
                </p>
                <dl className="mt-10 grid grid-cols-2 border-y border-black/15 py-5">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[#77746d]">
                      Dimensions
                    </dt>
                    <dd className="mt-2 text-sm">{standard?.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[#77746d]">
                      Sample price
                    </dt>
                    <dd className="mt-2 text-sm">${standard?.price} USD</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                {standard && (
                  <Link
                    href={`/shop/${standard.slug}`}
                    className="button-dark inline-flex items-center justify-center gap-3"
                  >
                    View Standard <ArrowRight size={16} />
                  </Link>
                )}
                {modified && (
                  <Link
                    href={`/shop/${modified.slug}`}
                    className="button-outline inline-flex items-center justify-center gap-3"
                  >
                    View Modified <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 flex items-center justify-between border-t border-black/15 pt-5">
          <p className="text-xs uppercase tracking-[0.16em] text-[#77746d]">
            Select a size
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className="grid size-10 place-items-center border border-black/20"
              onClick={() =>
                setSelected(
                  sizes[Math.max(0, sizes.findIndex((size) => size.name === selected) - 1)].name,
                )
              }
              aria-label="Previous size"
            >
              <Minus size={15} />
            </button>
            <button
              type="button"
              className="grid size-10 place-items-center border border-black/20"
              onClick={() =>
                setSelected(
                  sizes[Math.min(sizes.length - 1, sizes.findIndex((size) => size.name === selected) + 1)].name,
                )
              }
              aria-label="Next size"
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
