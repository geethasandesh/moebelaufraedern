import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { HomeHero } from "@/components/home-hero";
import { SizeStory } from "@/components/size-story";
import { products } from "@/data/products";

export default function Home() {
  const standard = products.filter((product) => product.category === "standard");
  const modified = products.filter((product) => product.category === "modified");

  return (
    <main className="bg-white text-[#171713]">
      <HomeHero />

      <SizeStory />

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="section-number">02 · The family</p>
              <h2 className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl">
                Four sizes.<br /><em>One system.</em>
              </h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-[#67655f] lg:justify-self-end">
              The same durable shell, composed proportions and smooth mobility
              across every size. Choose the footprint that works for your space.
            </p>
          </Reveal>
          <div className="mt-16 divide-y divide-black/15 border-y border-black/15">
            {standard.map((product, index) => (
              <Reveal key={product.slug}>
                <Link href={`/shop/${product.slug}`} className="group grid gap-6 py-8 md:grid-cols-[0.22fr_0.45fr_0.33fr] md:items-center md:py-10">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#77746d]">
                    0{index + 1} / {product.size}
                  </p>
                  <div className="relative aspect-[16/10] overflow-hidden bg-white">
                    <Image
                      src={product.image}
                      alt={`${product.name} wheeled box`}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="md:px-10">
                    <h3 className="font-display text-3xl">{product.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#67655f]">
                      {product.dimensions} · Sample ${product.price}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em]">
                      See this size <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 text-[#171713] sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="section-number">03 · Choose your interior</p>
              <h2 className="mt-5 max-w-xl font-display text-5xl leading-[0.95] sm:text-7xl">
                Original,<br /><em>or made for you.</em>
              </h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-[#67655f] lg:justify-self-end">
              Keep the original open shell, or choose a ready-made interior
              with shelves, drawers or compartments. The exterior stays the same.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-px bg-black/15 md:grid-cols-2">
            {[
              ["Standard", "A clean, open shell for flexible storage.", "/shop"],
              ["Modified", "A ready-made interior for immediate order.", "/shop"],
            ].map(([title, copy, href], index) => (
              <Reveal key={title} delay={index * 0.08} className="bg-white p-8 sm:p-12">
                <p className="text-xs uppercase tracking-[0.16em] text-[#77746d]">0{index + 1}</p>
                <h3 className="mt-20 font-display text-4xl">{title}</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#67655f]">{copy}</p>
                <Link href={href} className="mt-10 inline-flex items-center gap-3 border-b border-black/50 pb-2 text-xs uppercase tracking-[0.16em]">
                  Explore {title} <ArrowRight size={15} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="section-number">04 · Interior editions</p>
              <h2 className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl">
                The inside,<br /><em>considered.</em>
              </h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-[#67655f] lg:justify-self-end">
              Each ready-made edition uses the same shell and a distinct
              interior logic: shelf, drawer or divider.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {modified.slice(0, 3).map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.08}>
                <Link href={`/shop/${product.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-white">
                    <Image
                      src={product.image}
                      alt={`${product.name} interior edition`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] uppercase tracking-[0.16em]">
                      Modified · {product.size}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-5 border-b border-black/15 py-5">
                    <div>
                      <h3 className="font-display text-2xl">{product.name}</h3>
                      <p className="mt-2 text-sm text-[#77746d]">{product.features[0]}</p>
                    </div>
                    <ArrowRight className="mt-1 shrink-0 transition group-hover:translate-x-1" size={17} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <p className="section-number">05 · Custom program</p>
            <h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.95] sm:text-7xl">
              Build the inside.<br /><em>Keep the outside.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg text-base leading-7 text-[#67655f]">
              A 2D/3D playground is coming soon. It will let you compose
              shelves, drawers and dividers around the objects you actually own.
            </p>
            <Link href="/customize" className="button-dark mt-8 inline-flex items-center gap-3">
              Preview the program <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
