import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Weekly Specials | Cleveland Wholesale Promotions",
  description:
    "Cleveland Wholesale Cash & Carry weekly specials and promotional deals on candy, tobacco, beverages, and more. Updated every Monday.",
};

const specials = [
  {
    title: "Weekly Flyer",
    sub: "All Departments",
    desc: "Our full weekly promotional flyer covering deals across all product categories. Updated every Monday morning.",
    accent: "bg-brand-red",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Tobacco Specials",
    sub: "Cigarettes · Smokeless · Pipe",
    desc: "Weekly tobacco promotions including cigarette carton deals, smokeless specials, and manufacturer buy-downs.",
    accent: "bg-navy-700",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
  },
  {
    title: "Candy & Snack Deals",
    sub: "Name Brand Favorites",
    desc: "Deep discounts on top candy and snack brands. Perfect for front-end displays and impulse purchases.",
    accent: "bg-navy-700",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: "Beverage Promotions",
    sub: "Energy · Soda · Water",
    desc: "Case and half-case deals on energy drinks, sodas, bottled water, and specialty beverages.",
    accent: "bg-navy-700",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Seasonal Promotions",
    sub: "Limited Time Offers",
    desc: "Seasonal and holiday merchandise deals including gift items, seasonal candy, and themed displays.",
    accent: "bg-navy-700",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Cigar & Wrap Deals",
    sub: "Premium & Value Options",
    desc: "Weekly pricing on premium cigars, cigarillos, blunt wraps, and rolling papers.",
    accent: "bg-navy-700",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

export default function WeeklySpecialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-navy-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
        <div className="container-wide relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-red/10 border border-brand-red/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
            <span className="text-brand-red text-xs font-bold tracking-[0.2em] uppercase">Updated Every Monday</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            This Week&apos;s<br />
            <span className="text-brand-red">Best Deals.</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">
            New promotions every week on candy, tobacco, beverages, cigars, and seasonal merchandise. Log in to see current pricing and add items to your order.
          </p>
        </div>
      </section>

      {/* Login CTA */}
      <section className="py-10 bg-brand-red">
        <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <svg className="w-8 h-8 text-red-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <p className="text-white text-lg font-bold">
              Existing customers — view current pricing and place orders in the portal.
            </p>
          </div>
          <Link
            href="/customer-login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand-red text-sm font-black uppercase tracking-wide rounded-sm hover:bg-gray-100 transition-all whitespace-nowrap shadow-lg"
          >
            Login to Customer Portal
          </Link>
        </div>
      </section>

      {/* Specials grid */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Current Promotions</p>
            <h2 className="section-title">Weekly Specials by Category</h2>
            <p className="section-subtitle mx-auto text-center">
              Promotions are available to registered wholesale accounts only. Contact your sales rep or log in for full details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specials.map((special) => (
              <div
                key={special.title}
                className="group relative bg-white border border-gray-100 rounded-sm hover:border-brand-red/20 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />
                <div className="p-8">
                  <div className={`inline-flex items-center justify-center w-14 h-14 ${special.accent} rounded-sm text-white mb-5`}>
                    {special.icon}
                  </div>
                  <span className="text-xs font-bold text-brand-red uppercase tracking-widest block mb-2">{special.sub}</span>
                  <h3 className="text-xl font-black text-navy-900 mb-3 group-hover:text-brand-red transition-colors">{special.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6">{special.desc}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400 font-medium">Updated Weekly</span>
                    <Link
                      href="/customer-login"
                      className="text-xs font-bold text-brand-red hover:text-brand-red-dark uppercase tracking-wide flex items-center gap-1"
                    >
                      View Deals
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container-wide text-center">
          <h2 className="text-3xl font-black text-navy-900 mb-4">Don&apos;t Have an Account Yet?</h2>
          <p className="text-gray-500 text-lg mb-8 max-w-xl mx-auto">
            Apply to become a Cleveland Wholesale customer today and get access to exclusive weekly deals and wholesale pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/become-a-customer" className="btn-primary">Apply for a Wholesale Account</Link>
            <Link href="/contact" className="btn-outline">Contact Our Sales Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
