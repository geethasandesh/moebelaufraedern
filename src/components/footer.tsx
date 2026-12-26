import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-black/15 bg-[#171713] text-[#aaa79f]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-12">
        <div>
          <Link href="/" className="relative block h-12 w-[190px]" aria-label="Möbel Auf Rädern home">
            <Image
              src="/images/Möbel_Auf-Rädern.png"
              alt="Möbel Auf Rädern"
              fill
              sizes="190px"
              className="object-contain object-left brightness-0 invert"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6">
            Wheeled storage engineered for modern spaces. Designed to move, built to last.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-[#f7f5f1]">Explore</p>
          <div className="grid gap-3 text-sm">
            <Link href="/shop" className="hover:text-[#f7f5f1]">Shop all</Link>
            <Link href="/customize" className="hover:text-[#f7f5f1]">Custom program</Link>
            <Link href="/about" className="hover:text-[#f7f5f1]">Our story</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-[#f7f5f1]">Service</p>
          <div className="grid gap-3 text-sm">
            <Link href="/contact" className="hover:text-[#f7f5f1]">Contact</Link>
            <a href="mailto:studio@mor.storage" className="hover:text-[#f7f5f1]">studio@mor.storage</a>
            <p>Mon–Fri · 9:00–18:00</p>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 border-t border-white/10 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8 lg:px-12">
        <p>© 2026 MOR Storage. All rights reserved.</p>
        <p>Sample catalogue · Prices in USD</p>
      </div>
    </footer>
  );
}
