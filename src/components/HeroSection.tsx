"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const anim = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "none" : "translateY(32px)",
    transition: `opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms, transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms`,
    willChange: "opacity, transform" as const,
  });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cwcc-black">

      {/* Background layers */}
      <div className="absolute inset-0 line-grid opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-b from-cwcc-black via-cwcc-black/95 to-cwcc-black" />

      {/* Cinematic spotlight from top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(215,25,32,0.12) 0%, transparent 70%)",
        }}
      />
      {/* Side glow */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 100% 30%, rgba(215,25,32,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Left red accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-brand-red to-transparent" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cwcc-black to-transparent pointer-events-none z-10" />

      <div className="container-wide relative z-10 pt-32 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: content */}
          <div>
            {/* Top label */}
            <div style={anim(0)} className="flex items-center gap-3 mb-8">
              <span className="w-8 h-[2px] bg-brand-red" />
              <span className="text-brand-red text-[11px] font-bold tracking-[0.35em] uppercase">
                Est. 1982 · Northeast Ohio
              </span>
            </div>

            {/* Headline */}
            <div style={anim(100)}>
              <h1 className="font-black leading-[0.92] tracking-tight mb-2">
                <span className="block text-4xl md:text-5xl lg:text-6xl text-white/90">Cleveland</span>
                <span className="block text-5xl md:text-6xl lg:text-7xl text-white">Wholesale</span>
                <span className="block text-4xl md:text-5xl lg:text-6xl text-brand-red mt-1">
                  Cash &amp; Carry
                </span>
              </h1>
            </div>

            {/* Divider */}
            <div style={anim(200)} className="w-16 h-[2px] bg-brand-red my-8" />

            {/* Sub */}
            <div style={anim(250)}>
              <p className="text-xl text-white/80 font-light leading-relaxed mb-2">
                Supplying Ohio Businesses Since 1982.
              </p>
              <p className="text-base text-white/45 leading-relaxed max-w-lg">
                Your trusted wholesale partner for convenience stores, gas stations, smoke shops, restaurants, and vending companies. Over 6,000 products. Fast delivery. Competitive pricing. Family-owned for over 40 years.
              </p>
            </div>

            {/* CTAs */}
            <div style={anim(350)} className="flex flex-wrap gap-3 mt-10">
              <Link href="/become-a-customer" className="btn-primary">
                Become a Customer
              </Link>
              <Link href="/products" className="btn-secondary">
                Browse Products
              </Link>
              <Link href="/customer-login" className="btn-ghost">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Customer Login
              </Link>
            </div>

            {/* Trust badges */}
            <div style={anim(450)} className="flex flex-wrap items-center gap-6 mt-10 pt-10 border-t border-cwcc-border">
              {[
                { val: "40+", label: "Years in Business" },
                { val: "6,000+", label: "Products" },
                { val: "NE Ohio", label: "Delivery Coverage" },
              ].map((b) => (
                <div key={b.label}>
                  <p className="text-2xl font-black text-white">{b.val}</p>
                  <p className="text-[11px] text-white/40 uppercase tracking-widest">{b.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: logo + visual */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Rings */}
            <div className="absolute w-[500px] h-[500px] rounded-full border border-cwcc-border animate-pulse-slow" />
            <div className="absolute w-[380px] h-[380px] rounded-full border border-cwcc-border" />
            <div
              className="absolute w-[300px] h-[300px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(215,25,32,0.08) 0%, transparent 70%)" }}
            />

            {/* Corner brackets */}
            <div className="absolute w-[420px] h-[420px]">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-red" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-red" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-red" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-red" />
            </div>

            <div style={anim(200)} className="relative z-10 animate-float">
              <Image
                src="/logo.png"
                alt="Cleveland Wholesale Cash & Carry"
                width={380}
                height={380}
                className="w-72 h-72 lg:w-80 lg:h-80 object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={anim(800)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-brand-red to-transparent" />
      </div>
    </section>
  );
}
