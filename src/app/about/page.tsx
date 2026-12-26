import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About MOR Storage",
  description: "The story and principles behind MOR’s premium wheeled storage boxes.",
};

export default function AboutPage() {
  return (
    <main className="bg-white text-[#171713]">
      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
        <Reveal>
          <p className="section-number">About MOR</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl">Order, in motion.</h1>
        </Reveal>
        <Reveal delay={0.1} className="flex items-end">
          <p className="max-w-xl text-lg leading-8 text-zinc-600">
            MOR creates wheeled storage for spaces that need to work harder: studios, workshops, homes and the places in between.
          </p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
        <div className="relative aspect-[16/8] overflow-hidden bg-zinc-900">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85"
            alt="A modern studio interior"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
      </section>
      <section className="border-t border-zinc-200 px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="section-number">Our point of view</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Useful objects can still have presence.</h2>
            <div className="mt-8 grid gap-6 text-base leading-7 text-zinc-600 sm:grid-cols-2">
              <p>We began with a simple frustration: storage was either bulky and static, or light and temporary. There was little that felt intentional, durable and genuinely mobile.</p>
              <p>Our boxes combine an architectural exterior with practical interiors. Every edge, wheel and module is considered for daily use, long life and a quieter visual rhythm.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="section-number">Principles</p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">Built around four ideas.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Move with ease", "Smooth, secure mobility from room to room."],
              ["02", "Age honestly", "Durable materials selected to improve with use."],
              ["03", "Stay flexible", "Interiors that adapt as needs change."],
              ["04", "Look composed", "A visual language that belongs in modern spaces."],
            ].map(([number, title, copy], index) => (
              <Reveal key={number} delay={index * 0.08} className="bg-white p-8">
                <p className="text-xs text-zinc-400">{number}</p>
                <h3 className="mt-16 font-display text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{copy}</p>
              </Reveal>
            ))}
          </div>
          <Link href="/shop" className="mt-12 inline-flex border-b border-black pb-2 text-sm uppercase tracking-[0.16em]">Explore the collection</Link>
        </div>
      </section>
    </main>
  );
}
