import type { Metadata } from "next";
import Link from "next/link";
import { Box, Grid3X3, Move3d, SlidersHorizontal } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Custom Wheeled Storage — Coming Soon",
  description: "A future 2D and 3D interior design playground for custom wheeled storage boxes.",
};

export default function CustomizePage() {
  return (
    <main className="bg-white text-[#171713]">
      <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative mx-auto max-w-[1440px]">
          <Reveal>
            <p className="section-number">Custom program · Coming soon</p>
            <h1 className="mt-6 max-w-5xl font-display text-5xl leading-[0.92] tracking-tight sm:text-7xl lg:text-[96px]">
              Design the inside.<br /><em>Keep the outside iconic.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
              Soon, you’ll compose shelves, drawers and dividers in an interactive 2D/3D playground, then order a box built around the way you live.
            </p>
            <Link href="/contact" className="mt-10 inline-flex bg-black px-6 py-4 text-sm uppercase tracking-[0.16em] text-white hover:bg-zinc-800">
              Join the custom waitlist
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="section-number">The future experience</p>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl">From blank shell to exact fit.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-8 text-zinc-600">The custom configurator is being designed to make complex storage feel simple. Build in 2D, inspect in 3D and receive an instant, production-ready summary.</p>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Box, "Choose a shell", "Select your size and exterior finish."],
              [Grid3X3, "Plan in 2D", "Arrange modules on a precise floor plan."],
              [Move3d, "Inspect in 3D", "Rotate, zoom and understand every detail."],
              [SlidersHorizontal, "Refine & order", "Adjust tolerances and submit your build."],
            ].map(([Icon, title, copy], index) => {
              const StepIcon = Icon as typeof Box;
              return (
                <Reveal key={String(title)} delay={index * 0.08} className="bg-white p-8">
                  <StepIcon size={28} className="text-zinc-500" />
                  <p className="mt-12 text-xs uppercase tracking-[0.18em] text-zinc-600">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl">{String(title)}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-500">{String(copy)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
