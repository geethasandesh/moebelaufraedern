import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact MOR Storage",
  description: "Ask about Standard, Modified or future Custom wheeled storage boxes.",
};

export default function ContactPage() {
  return (
    <main className="bg-white text-[#171713]">
      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12 lg:py-28">
        <div>
          <p className="section-number">Contact</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl">Let’s talk storage.</h1>
          <p className="mt-8 max-w-md text-lg leading-8 text-zinc-600">
            Tell us what you’re storing, where it needs to live and which size is on your mind. We’ll help you find the right starting point.
          </p>
          <div className="mt-12 border-t border-black/15 pt-8">
            <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">Direct</p>
            <a href="mailto:studio@mor.storage" className="mt-3 block text-lg hover:underline">studio@mor.storage</a>
            <p className="mt-8 text-xs uppercase tracking-[0.16em] text-zinc-500">Studio hours</p>
            <p className="mt-3 text-sm text-zinc-600">Monday–Friday · 9:00–18:00</p>
          </div>
        </div>
        <div className="border border-black/15 p-6 sm:p-10">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
