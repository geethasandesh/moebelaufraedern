"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/#sizes", label: "Sizes" },
  { href: "/customize", label: "Interiors" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 text-[#171713] backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="relative block h-10 w-[165px]" onClick={() => setOpen(false)} aria-label="Möbel Auf Rädern home">
          <Image
            src="/images/Möbel_Auf-Rädern.png"
            alt="Möbel Auf Rädern"
            fill
            priority
            sizes="165px"
            className="object-contain object-left"
          />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors hover:text-black ${pathname === link.href ? "text-black" : "text-[#77746d]"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden items-center gap-3 border border-black/15 px-4 py-2.5 text-xs uppercase tracking-[0.12em] md:flex"
        >
          <span>Box for</span>
          <strong className="font-medium">MOR</strong>
          <span className="grid size-5 place-items-center rounded-full border border-black/30 text-[10px]">0</span>
        </Link>
        <button
          type="button"
          className="grid size-10 place-items-center md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-black/10 px-5 py-5 md:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-black/10 py-4 text-lg text-[#595750]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block border-b border-black/10 py-4 text-lg text-[#595750]"
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
