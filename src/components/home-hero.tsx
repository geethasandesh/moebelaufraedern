"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { ProductSize } from "@/data/products";

const sizes: Array<{ name: ProductSize; note: string; scale: number }> = [
  { name: "Small", note: "Compact storage for desks and daily essentials.", scale: 0.72 },
  { name: "Medium", note: "The versatile box for studios and shared rooms.", scale: 0.86 },
  { name: "Large", note: "High-capacity storage for tools and collections.", scale: 1 },
  { name: "XL", note: "Maximum storage for workshops and demanding spaces.", scale: 1.12 },
];

export function HomeHero() {
  const [selected, setSelected] = useState<ProductSize>("Medium");
  const activeIndex = sizes.findIndex((size) => size.name === selected);
  const active = sizes[activeIndex];

  function changeSize(direction: -1 | 1) {
    const next = Math.min(sizes.length - 1, Math.max(0, activeIndex + direction));
    setSelected(sizes[next].name);
  }

  return (
    <section className="relative min-h-[calc(100svh-4.5rem)] overflow-hidden border-b border-black/10 bg-white">
      <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        <div className="relative z-10 flex flex-col px-5 pb-10 pt-10 sm:px-8 lg:px-12 lg:pb-12 lg:pt-14">
          <p className="max-w-sm text-sm leading-6 text-[#595956] sm:text-base">
            MOR makes refined wheeled storage boxes in four sizes. Choose your
            size, then select an original or modified interior.
          </p>

          <div className="mt-auto pt-20 lg:pt-0">
            <AnimatePresence mode="wait">
              <motion.h1
                key={selected}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="font-display text-[clamp(4.25rem,9vw,8.5rem)] leading-[0.82] tracking-[-0.065em]"
              >
                Storage for<br /><strong>{selected}.</strong>
              </motion.h1>
            </AnimatePresence>

            <div className="mt-9 flex items-stretch">
              <button
                type="button"
                onClick={() => changeSize(-1)}
                disabled={activeIndex === 0}
                className="grid size-12 place-items-center border border-black/15 disabled:opacity-35"
                aria-label="Previous size"
              >
                <Minus size={16} />
              </button>
              <div className="flex items-center gap-2 border-y border-black/15 px-4">
                {sizes.map((size) => (
                  <button
                    key={size.name}
                    type="button"
                    onClick={() => setSelected(size.name)}
                    className={`size-5 rounded-full border transition ${
                      selected === size.name
                        ? "border-[#2c4fc2] bg-[#2c4fc2]"
                        : "border-black/25 bg-transparent hover:border-black"
                    }`}
                    aria-label={`Select ${size.name}`}
                    aria-pressed={selected === size.name}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => changeSize(1)}
                disabled={activeIndex === sizes.length - 1}
                className="grid size-12 place-items-center border border-black/15 disabled:opacity-35"
                aria-label="Next size"
              >
                <Plus size={16} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={active.note}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 max-w-md text-sm leading-6 text-[#595956]"
              >
                {active.note}
              </motion.p>
            </AnimatePresence>

            <Link
              href="/shop"
              className="mt-7 inline-flex border-b border-black pb-1 text-xs uppercase tracking-[0.16em]"
            >
              The right box for {selected}
            </Link>
          </div>
        </div>

        <div className="relative min-h-[58vh] overflow-hidden lg:min-h-full">
          <div className="absolute right-5 top-5 z-10 text-[10px] uppercase tracking-[0.18em] text-[#595956] sm:right-8 lg:right-12">
            Fig. 1 · MOR {selected} · drawn to scale
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: active.scale }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-[-4%] sm:inset-[-8%]"
            >
              <Image
                src="/images/bluebox1.png"
                alt={`MOR ${selected} wheeled storage box`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 68vw"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
