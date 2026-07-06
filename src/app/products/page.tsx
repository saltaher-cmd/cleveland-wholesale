import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products | 6,000+ Wholesale Products",
  description:
    "Browse Cleveland Wholesale's full product catalog — candy, snacks, beverages, tobacco, cigars, disposable vapes, household goods, automotive, cleaning supplies, and more.",
};

const categories = [
  { name: "Automotive Supplies", icon: "🚗" },
  { name: "Bags & Supplies", icon: "🛍️" },
  { name: "Candy Bags / Theatre Box Candies", icon: "🎬" },
  { name: "Candy Bars", icon: "🍫" },
  { name: "Novelty Candies", icon: "🍭" },
  { name: "Change Maker Candies", icon: "🪙" },
  { name: "Cigarettes", icon: "🚬" },
  { name: "General Merchandise", icon: "📦" },
  { name: "Groceries", icon: "🛒" },
  { name: "Gum & Mints", icon: "🌿" },
  { name: "Health & Beauty Care", icon: "💄" },
  { name: "Households", icon: "🏠" },
  { name: "Juice & Drinks", icon: "🥤" },
  { name: "Nicotine Pouches", icon: "🫙" },
  { name: "Pet Supplies", icon: "🐾" },
  { name: "Snacks", icon: "🍿" },
  { name: "Tobacco Products", icon: "🌱" },
  { name: "Tobacco Accessories", icon: "🔥" },
  { name: "Vapes", icon: "💨" },
];

export default function ProductsPage() {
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
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Our Catalog</p>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            6,000+ Products.<br />
            <span className="text-brand-red">One Source.</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed mb-8">
            From candy and beverages to tobacco, vapes, household goods, and automotive — Cleveland Wholesale is your single-source wholesale partner.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 p-6 bg-navy-800/50 border border-navy-700 rounded-sm max-w-2xl">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-white">Pricing is not displayed publicly.</span> Registered wholesale customers can log in to view pricing and place orders. New to Cleveland Wholesale?{" "}
                <Link href="/become-a-customer" className="text-brand-red hover:underline font-semibold">Apply for an account.</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">All Categories</p>
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle mx-auto text-center">
              Contact your sales rep or log into the ordering portal for current availability and pricing.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="group flex flex-col items-center text-center gap-3 p-6 bg-white border border-gray-100 rounded-sm hover:border-brand-red/20 hover:shadow-lg transition-all duration-300"
              >
                <span className="text-4xl">{cat.icon}</span>
                <h3 className="font-black text-navy-900 text-sm leading-snug group-hover:text-brand-red transition-colors duration-200">
                  {cat.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-950">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to Place an Order?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Existing customers can log in to browse inventory, check pricing, and place orders. New businesses can apply for a wholesale account.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/customer-login" className="btn-primary">Log In to Order</Link>
            <Link
              href="/become-a-customer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 text-white text-sm font-semibold uppercase tracking-wide rounded-sm hover:border-white transition-all"
            >
              Apply for an Account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
