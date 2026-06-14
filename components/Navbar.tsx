"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  NAVBAR — image & layout
 * ═══════════════════════════════════════════════════════════════════
 *  Logo path → lib/assets.ts → assetPaths.hero.logo
 *  Logo box:  `h-[44px] w-[54px]` + Image `fill object-contain`
 *  Site name: `text-[20px]` / `sm:text-[22px]`
 *  Nav links: `font-capriola text-[15px]` | underline on hover
 * ═══════════════════════════════════════════════════════════════════
 */

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "Solar Calculator", href: "#calculator" },
  { label: "Products", href: "#products" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/50 backdrop-blur-md" : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex max-w-360 items-center px-3 py-2 lg:px-22.25 lg:py-4.5">
        {/* Logo + name — pinned left */}
        <Link href="#home" className="flex shrink-0 items-center gap-2 -ml-2 lg:-ml-20">
          <div className="relative h-11 w-13.5">
            <Image
              src={images.hero.logo}
              alt="Suryashakti Energies logo"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
          <p className="relative top-px font-abhaya text-[20px] font-black leading-none sm:text-[22px]">
            <span className="text-[#060689]">SURYASHAKTI</span>{" "}
            <span className="text-accent-green">ENERGIES</span>
          </p>
        </Link>

        {/* Nav links — pushed right */}
        <nav className="ml-auto hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative pb-1 font-capriola text-[15px] text-white/40 transition-colors hover:text-white/90"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent-green transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="ml-auto font-capriola text-[15px] text-white/80 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-controls="mobile-nav-menu"
          onClick={toggleMenu}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-nav-menu"
        className={`lg:hidden border-t border-white/10 bg-black/95 transition-all duration-300 ease-out ${menuOpen
            ? "max-h-[calc(100vh-70px)] overflow-y-auto opacity-100 py-4"
            : "max-h-0 overflow-hidden opacity-0 py-0"
          }`}
      >
        <div className="mx-auto max-w-360 px-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-capriola text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
