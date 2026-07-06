"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/weekly-specials", label: "Weekly Specials" },
  { href: "/delivery-area", label: "Delivery" },
  { href: "/become-a-customer", label: "Become a Customer" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cwcc-black/98 backdrop-blur-md border-b border-cwcc-border shadow-2xl shadow-black/50"
          : "bg-cwcc-black/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      {/* Top info bar */}
      <div className={`border-b border-cwcc-border transition-all duration-500 ${scrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"}`}>
        <div className="container-wide py-2 flex items-center justify-between">
          <p className="text-white/30 text-[10px] font-medium tracking-[0.2em] uppercase">
            Northeast Ohio&apos;s Wholesale Distributor Since 1982
          </p>
          <div className="flex items-center gap-4 text-white/30 text-[10px] tracking-widest uppercase">
            <span>216-391-2274</span>
            <span className="w-px h-3 bg-cwcc-border" />
            <span>Mon–Sat 6:00am–6:00pm · Closed Sunday</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-wide">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0 group">
            <Image
              src="/logo.png"
              alt="Cleveland Wholesale Cash & Carry"
              width={140}
              height={140}
              className="h-14 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-6 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-150 ${
                  pathname === link.href
                    ? "text-brand-red"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-brand-red" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right: CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/customer-login"
              className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-brand-red text-white text-[11px] font-black tracking-[0.2em] uppercase hover:bg-brand-red-light transition-all duration-150 shadow-lg shadow-brand-red/20"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Customer Login
            </Link>

            <button
              className="xl:hidden p-2 text-white/50 hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`xl:hidden transition-all duration-300 border-t border-cwcc-border bg-cwcc-black overflow-hidden ${mobileOpen ? "max-h-screen" : "max-h-0"}`}>
        <div className="container-wide py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-3 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                pathname === link.href
                  ? "text-brand-red border-l-2 border-brand-red pl-3"
                  : "text-white/50 hover:text-white border-l-2 border-transparent pl-3"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 pt-4 border-t border-cwcc-border flex flex-col gap-3">
            <Link href="/customer-login" className="btn-primary justify-center">
              Customer Login
            </Link>
            <Link href="/become-a-customer" className="btn-secondary justify-center">
              Become a Customer
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
