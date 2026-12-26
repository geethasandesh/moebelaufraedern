"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="group">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          <Image
            src={product.image}
            alt={`${product.name} wheeled storage box`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-[1.035]"
          />
          <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[#171713]">
            {product.category === "standard" ? "Standard" : "Modified"}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#77746d]">{product.size} · Sample</p>
            <h3 className="mt-2 font-display text-xl font-medium">{product.name}</h3>
            <p className="mt-2 text-sm text-[#77746d]">{product.dimensions}</p>
          </div>
          <div className="text-right">
            <p className="font-medium">${product.price}</p>
            <ArrowUpRight className="ml-auto mt-3 text-[#77746d] transition group-hover:text-black" size={19} />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
