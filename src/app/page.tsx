import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import BrandCarousel from "@/components/BrandCarousel";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Cleveland Wholesale Cash & Carry | Wholesale Distributor in Ohio Since 1982",
  description:
    "Northeast Ohio's trusted wholesale distributor since 1982. Gas stations, convenience stores, smoke shops, restaurants & vending companies. 6,000+ products, local delivery, competitive pricing.",
};

/* ── DATA ──────────────────────────────────────────────────────── */

const categories = [
  {
    title: "Convenience Stores",
    desc: "Complete product lines for c-store operators — candy, snacks, beverages, tobacco, and more.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: "from-blue-950/60",
  },
  {
    title: "Gas Stations",
    desc: "High-margin impulse items and fuel-stop essentials. Everything from drinks to automotive products.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    color: "from-emerald-950/60",
  },
  {
    title: "Smoke Shops",
    desc: "Premium tobacco, cigars, wraps, rolling papers, lighters, and disposable vapes at wholesale pricing.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: "from-purple-950/60",
  },
  {
    title: "Restaurants",
    desc: "Beverages, groceries, cleaning supplies, and food service essentials for dining operations.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "from-orange-950/60",
  },
  {
    title: "Vending Companies",
    desc: "High-turn snacks, candy, and drinks perfect for vending route operators across Northeast Ohio.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    color: "from-yellow-950/60",
  },
  {
    title: "Household & General",
    desc: "Cleaning supplies, paper goods, personal care, and everyday household essentials for all retailers.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    color: "from-teal-950/60",
  },
];

const features = [
  { title: "Family Owned Since 1982", desc: "Four generations of trust built on personal relationships with every account." },
  { title: "6,000+ Products", desc: "One supplier for candy, tobacco, vapes, beverages, groceries, household, and more." },
  { title: "Competitive Pricing", desc: "Volume-based wholesale pricing that protects your margins and grows your business." },
  { title: "Weekly Specials", desc: "New promotional pricing every Monday across our highest-turn product categories." },
  { title: "Local Delivery Fleet", desc: "Our own trucks run scheduled routes throughout Northeast Ohio every week." },
  { title: "Dedicated Sales Team", desc: "Know your rep by name. We're available by phone, not through a ticket system." },
  { title: "Cash & Carry Warehouse", desc: "Walk in anytime during business hours, pick your product, load and go." },
  { title: "Trusted by 500+ Businesses", desc: "Hundreds of active accounts across Northeast Ohio rely on us every week." },
];

const productLines = [
  { name: "Tobacco & Cigarettes", count: "150+ SKUs" },
  { name: "Cigars & Wraps", count: "100+ SKUs" },
  { name: "Disposable Vapes", count: "80+ SKUs" },
  { name: "Candy & Confections", count: "200+ SKUs" },
  { name: "Energy Drinks", count: "60+ SKUs" },
  { name: "Beverages", count: "300+ SKUs" },
  { name: "Salty Snacks", count: "250+ SKUs" },
  { name: "Grocery & Dry Goods", count: "500+ SKUs" },
  { name: "Household Products", count: "400+ SKUs" },
  { name: "Automotive Fluids", count: "120+ SKUs" },
  { name: "Lighters & Accessories", count: "50+ SKUs" },
  { name: "General Merchandise", count: "1,000+ SKUs" },
];

const specials = [
  { category: "Tobacco", title: "Cigarette Carton Deals", desc: "Weekly carton pricing on major brands. Updated every Monday." },
  { category: "Cigars", title: "Cigar & Wrap Specials", desc: "Promotional pricing on Backwoods, Swisher, Dutch Masters, and more." },
  { category: "Beverages", title: "Energy Drink Cases", desc: "Case pricing on Red Bull, Monster, Celsius, Reign, and Prime." },
  { category: "Candy", title: "Candy & Snack Buys", desc: "Deep discounts on top candy brands — Snickers, Skittles, Takis, and more." },
];

const testimonials = [
  {
    quote: "Cleveland Wholesale has been our main supplier for 8 years. The pricing is unbeatable and they always have what we need in stock.",
    name: "Mike T.",
    business: "Convenience Store Owner",
    city: "Akron, OH",
    rating: 5,
  },
  {
    quote: "Our smoke shop wouldn't run without them. The tobacco and vape selection is massive and the delivery is always on time.",
    name: "Sarah K.",
    business: "Smoke Shop Operator",
    city: "Cleveland, OH",
    rating: 5,
  },
  {
    quote: "We switched from a national supplier to Cleveland Wholesale and our costs dropped immediately. Family owned really makes the difference.",
    name: "James R.",
    business: "Gas Station Manager",
    city: "Canton, OH",
    rating: 5,
  },
  {
    quote: "Best wholesale supplier in Northeast Ohio. The weekly specials alone save us hundreds every month on our vending routes.",
    name: "Linda M.",
    business: "Vending Route Operator",
    city: "Youngstown, OH",
    rating: 5,
  },
];

/* ── PAGE ──────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <HeroSection />

      {/* ── STATS ────────────────────────────────────────── */}
      <StatsSection />

      {/* ── CATEGORIES ───────────────────────────────────── */}
      <section className="py-28 bg-cwcc-black relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-60" />
        <div className="container-wide relative z-10">
          <ScrollReveal>
            <span className="section-label">Who We Supply</span>
            <h2 className="section-title max-w-2xl mb-4">
              Everything Your Business Needs
            </h2>
            <p className="section-sub max-w-2xl mb-16">
              Cleveland Wholesale serves five distinct business verticals across Northeast Ohio. One supplier, thousands of products, zero hassle.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-cwcc-border">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 80} direction="up">
                <div className={`group relative bg-cwcc-charcoal hover:bg-cwcc-card transition-all duration-400 p-8 overflow-hidden h-full`}>
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  {/* Red top border on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

                  <div className="relative z-10">
                    <div className="text-white/20 group-hover:text-brand-red transition-colors duration-300 mb-6">
                      {cat.icon}
                    </div>
                    <h3 className="text-lg font-black text-white uppercase tracking-wide mb-3 group-hover:text-white transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-white/40 group-hover:text-white/60 leading-relaxed transition-colors">
                      {cat.desc}
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-brand-red opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Learn More</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────── */}
      <section className="py-28 bg-cwcc-dark relative overflow-hidden">
        <div className="absolute inset-0 line-grid opacity-100" />
        {/* Red diagonal accent */}
        <div
          className="absolute right-0 top-0 w-1/3 h-full pointer-events-none"
          style={{ background: "linear-gradient(to left, rgba(215,25,32,0.04), transparent)" }}
        />
        <div className="container-wide relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left: warehouse visual placeholder */}
            <ScrollReveal direction="left">
              <div className="relative">
                {/* Main visual box */}
                <div className="relative bg-cwcc-charcoal border border-cwcc-border aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/warehouse.png"
                    alt="Cleveland Wholesale Cash & Carry warehouse exterior"
                    fill
                    className="object-cover"
                  />

                  {/* Corner brackets */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-brand-red/40" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-brand-red/40" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-brand-red/40" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-brand-red/40" />
                </div>

                {/* Floating stat card */}
                <div className="absolute -bottom-5 -right-5 bg-brand-red p-5 border-t-4 border-brand-red-dark shadow-2xl">
                  <p className="text-4xl font-black text-white">40+</p>
                  <p className="text-white/80 text-[11px] uppercase tracking-[0.2em]">Years Serving Ohio</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: features */}
            <div>
              <ScrollReveal direction="right">
                <span className="section-label">Why Cleveland Wholesale</span>
                <h2 className="section-title mb-12">
                  The Wholesale Partner Your Business Deserves
                </h2>
              </ScrollReveal>

              <div className="space-y-0">
                {features.map((f, i) => (
                  <ScrollReveal key={f.title} delay={i * 60} direction="right">
                    <div className="group flex items-start gap-5 py-5 border-b border-cwcc-border hover:border-brand-red/30 transition-colors duration-200">
                      <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center border border-cwcc-border group-hover:border-brand-red/40 group-hover:bg-brand-red/5 transition-all duration-200 mt-0.5">
                        <svg className="w-3.5 h-3.5 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm uppercase tracking-wide mb-1">{f.title}</p>
                        <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={500} direction="right">
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="/become-a-customer" className="btn-primary">Open an Account</Link>
                  <Link href="/about" className="btn-secondary">Our Story</Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND CAROUSEL ───────────────────────────────── */}
      <BrandCarousel />

      {/* ── PRODUCT LINES ────────────────────────────────── */}
      <section className="py-28 bg-cwcc-black relative overflow-hidden">
        <div className="absolute inset-0 red-grid opacity-40" />
        <div className="container-wide relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
            <ScrollReveal className="lg:col-span-2" direction="left">
              <span className="section-label">What We Carry</span>
              <h2 className="section-title mb-6">
                6,000+ Products.<br />One Supplier.
              </h2>
              <p className="text-white/40 leading-relaxed text-base mb-8">
                From tobacco to candy, beverages to household goods — if your business needs it, we stock it. No fragmented orders, no multiple invoices.
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/products" className="btn-primary">View Full Catalog</Link>
                <Link href="/customer-login" className="btn-secondary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Login for Pricing
                </Link>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-px bg-cwcc-border">
              {productLines.map((p, i) => (
                <ScrollReveal key={p.name} delay={i * 40} direction="up">
                  <div className="group bg-cwcc-dark hover:bg-cwcc-charcoal transition-colors duration-200 p-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                      <span className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors uppercase tracking-wide">
                        {p.name}
                      </span>
                    </div>
                    <span className="text-[11px] text-brand-red font-bold tracking-wide">{p.count}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DELIVERY ─────────────────────────────────────── */}
      <section className="py-28 bg-cwcc-dark relative overflow-hidden">
        <div className="absolute inset-0 line-grid" />
        {/* Red spotlight */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(215,25,32,0.06) 0%, transparent 70%)" }}
        />
        <div className="container-wide relative z-10">
          <div className="text-center mb-16">
            <ScrollReveal>
              <span className="section-label">Coverage Area</span>
              <h2 className="section-title mb-4">We Come to You.</h2>
              <p className="section-sub max-w-xl mx-auto">
                Warehouse pickup or scheduled delivery throughout Northeast Ohio. You choose what works for your business.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-cwcc-border mb-16">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
                title: "Warehouse Pickup",
                desc: "Walk our warehouse floor, fill your order, and load the same day. No appointment needed during business hours.",
                badge: "Cash & Carry",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                ),
                title: "Scheduled Delivery",
                desc: "Our delivery fleet runs regular routes throughout Northeast Ohio. Get on the schedule and never worry about supply.",
                badge: "Weekly Routes",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Northeast Ohio",
                desc: "Cleveland, Akron, Canton, Youngstown, Lorain, Elyria, and the surrounding region — we know this territory.",
                badge: "Full Coverage",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="group bg-cwcc-charcoal hover:bg-cwcc-card transition-all duration-300 p-10 h-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red" />
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-cwcc-dark border border-cwcc-border text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold text-brand-red tracking-[0.25em] uppercase mb-3 block">{item.badge}</span>
                  <h3 className="text-xl font-black text-white mb-3 uppercase tracking-wide">{item.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Warehouse Map */}
          <ScrollReveal>
            <div className="relative bg-cwcc-charcoal border border-cwcc-border p-8 text-center overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red to-transparent" />
              <div className="h-64 relative overflow-hidden mb-6">
                <iframe
                  src="https://www.google.com/maps?q=3341+Superior+Ave,+Cleveland,+OH+44114&z=10&output=embed"
                  className="absolute inset-0 w-full h-full grayscale invert-[0.92] contrast-[1.1]"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cleveland Wholesale Cash & Carry warehouse location and delivery region"
                />
              </div>
              <p className="text-white/20 text-xs">3341 Superior Ave, Cleveland, OH 44114 · Contact us to confirm delivery to your area</p>
              <Link href="/delivery-area" className="mt-4 inline-flex btn-primary text-xs">
                View Delivery Details
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── WEEKLY SPECIALS ───────────────────────────────── */}
      <section className="py-28 bg-cwcc-black relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-50" />
        <div className="container-wide relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 bg-brand-red/10 border border-brand-red/20 px-3 py-1.5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                <span className="text-brand-red text-[10px] font-bold tracking-[0.3em] uppercase">Updated Every Monday</span>
              </div>
              <h2 className="section-title">Weekly Specials</h2>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <Link href="/weekly-specials" className="inline-flex items-center gap-2 text-brand-red text-sm font-bold uppercase tracking-widest hover:text-brand-red-light transition-colors">
                View All Specials
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-cwcc-border mb-10">
            {specials.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="group bg-cwcc-charcoal hover:bg-cwcc-card transition-all duration-300 p-7 relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
                  <span className="text-[10px] font-black text-brand-red tracking-[0.25em] uppercase mb-4 block">{s.category}</span>
                  <h3 className="text-base font-black text-white uppercase tracking-wide mb-3 group-hover:text-brand-red transition-colors duration-200">{s.title}</h3>
                  <p className="text-white/35 text-sm leading-relaxed">{s.desc}</p>
                  <div className="mt-5 pt-4 border-t border-cwcc-border">
                    <Link href="/customer-login" className="text-[11px] font-bold text-white/30 hover:text-brand-red uppercase tracking-widest transition-colors duration-200 flex items-center gap-2">
                      Login to View Pricing
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border border-cwcc-border p-8 bg-cwcc-charcoal">
              <div>
                <p className="text-white font-black text-lg uppercase tracking-wide">Existing customers access full pricing in the portal.</p>
                <p className="text-white/30 text-sm mt-1">New deals added every Monday morning.</p>
              </div>
              <Link href="/customer-login" className="btn-primary whitespace-nowrap">
                Login to Portal
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-28 bg-cwcc-dark relative overflow-hidden">
        <div className="absolute inset-0 line-grid" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" />
        <div className="container-wide relative z-10">
          <ScrollReveal className="text-center mb-16">
            <span className="section-label">What Our Customers Say</span>
            <h2 className="section-title">Trusted Across Northeast Ohio</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-cwcc-border">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 80}>
                <div className="group bg-cwcc-charcoal hover:bg-cwcc-card transition-all duration-300 p-7 h-full relative">
                  {/* Quote mark */}
                  <div className="text-brand-red/10 font-black text-7xl leading-none absolute top-4 right-5 select-none group-hover:text-brand-red/20 transition-colors">&ldquo;</div>
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-5">
                    {[...Array(t.rating)].map((_, j) => (
                      <svg key={j} className="w-3.5 h-3.5 text-brand-red" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-6 relative z-10">&ldquo;{t.quote}&rdquo;</p>
                  <div className="pt-4 border-t border-cwcc-border">
                    <p className="text-white font-bold text-sm">{t.name}</p>
                    <p className="text-brand-red text-[11px] font-bold uppercase tracking-widest mt-0.5">{t.business}</p>
                    <p className="text-white/25 text-[11px] mt-0.5">{t.city}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────── */}
      <section className="relative py-32 bg-brand-red overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 line-grid opacity-20" />
        {/* Dark vignette edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-red-dark/60 via-transparent to-brand-red-dark/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red-dark/40 via-transparent to-brand-red-dark/40" />

        <div className="container-wide relative z-10 text-center">
          <ScrollReveal>
            <p className="text-red-200/70 text-[11px] font-bold tracking-[0.35em] uppercase mb-5">Get Started Today</p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight mb-6">
              Ready to Become<br />a Customer?
            </h2>
            <p className="text-red-100/70 text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Join hundreds of Northeast Ohio businesses that rely on Cleveland Wholesale for competitive pricing, massive selection, and reliable local delivery.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/become-a-customer"
                className="inline-flex items-center gap-2 px-10 py-4 bg-white text-brand-red font-black text-sm uppercase tracking-widest hover:bg-gray-100 transition-all duration-200 shadow-2xl"
              >
                Become a Customer
              </Link>
              <Link
                href="/customer-login"
                className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white/50 text-white font-black text-sm uppercase tracking-widest hover:border-white hover:bg-white/10 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Customer Login
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
