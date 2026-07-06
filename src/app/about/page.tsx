import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Family-Owned Wholesale Distributor Since 1982",
  description:
    "Cleveland Wholesale Cash & Carry has served Ohio businesses since 1982. Learn about our history, mission, values, and commitment to Northeast Ohio.",
};

const values = [
  {
    title: "Reliability",
    desc: "When you place an order with Cleveland Wholesale, it arrives on time, correctly filled. That's been our promise since day one.",
  },
  {
    title: "Competitive Pricing",
    desc: "We work hard to bring you the best wholesale pricing so your business stays profitable and competitive in your market.",
  },
  {
    title: "Relationships First",
    desc: "We're not a faceless corporation. We know our customers by name and build long-term partnerships that support your growth.",
  },
  {
    title: "Product Depth",
    desc: "With 6,000+ products across dozens of categories, we're the one-stop source that saves you time, money, and headaches.",
  },
];

const timeline = [
  { year: "1982", event: "Just Snacks is founded by the Altaher family — a candy bagging company on Twinkie Lane in Cleveland, Ohio." },
  { year: "1990s", event: "Just Snacks grows into a full candy wholesale distributor, building relationships with convenience stores and gas stations across Northeast Ohio." },
  { year: "2007", event: "Opens Cleveland Wholesale Cash & Carry, expanding beyond candy into a full wholesale product line and launching local delivery routes." },
  { year: "2010s", event: "Adds disposable vapes, expands candy and snack lines, and grows to 4,000+ SKUs." },
  { year: "Today", event: "Serving hundreds of businesses with 6,000+ products and a reputation built over four decades." },
];

export default function AboutPage() {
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
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Our Story</p>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            Built on Trust.<br />
            <span className="text-brand-red">42 Years Strong.</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">
            Cleveland Wholesale Cash &amp; Carry has served Ohio businesses since 1982. As a family-owned wholesale distributor, we built our reputation on relationships, reliability, competitive pricing, and helping local stores succeed.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Our History</p>
              <h2 className="section-title mb-6">A Legacy of Serving Ohio Business</h2>
              <div className="prose prose-lg text-gray-600 leading-relaxed space-y-5">
                <p>
                  Our story starts in 1982, when the Altaher family founded Just Snacks, a candy bagging company on Twinkie Lane in Cleveland, Ohio. What began as a small candy operation grew steadily over the next two decades, building relationships with convenience stores and gas stations across Northeast Ohio.
                </p>
                <p>
                  In 2007, that growth led to the next chapter: Cleveland Wholesale Cash &amp; Carry opened its doors, expanding far beyond candy into a full wholesale product line. What started as a small warehouse operation has grown into one of the region&apos;s most trusted wholesale distributors, supplying hundreds of accounts across dozens of product categories.
                </p>
                <p>
                  As a family-owned business, we&apos;ve always operated on the principle that relationships come first. We know our customers by name. We understand the pressures of running a small business. And we&apos;ve built our entire operation around making your life easier — better pricing, bigger selection, and reliable supply.
                </p>
                <p>
                  Over four decades, we&apos;ve expanded our warehouse, broadened our product lines, and extended our delivery routes — but our commitment to family-owned customer service has never changed. You&apos;re not dealing with a call center. You&apos;re dealing with the same family that has served Northeast Ohio since 1982.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-6">Company Timeline</p>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
                <div className="flex flex-col gap-6">
                  {timeline.map((item) => (
                    <div key={item.year} className="flex gap-6 items-start pl-12 relative">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-brand-red flex items-center justify-center flex-shrink-0">
                        <span className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <div>
                        <span className="text-brand-red font-black text-sm tracking-wide uppercase">{item.year}</span>
                        <p className="text-gray-600 text-sm leading-relaxed mt-1">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-navy-950 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container-wide relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-4">Our Mission</p>
          <blockquote className="text-2xl md:text-3xl font-bold text-white leading-relaxed mb-8">
            &ldquo;To be the most reliable, competitively priced, and relationship-driven wholesale distributor in Northeast Ohio — so local businesses can focus on serving their communities.&rdquo;
          </blockquote>
          <p className="text-gray-400">— Cleveland Wholesale Cash &amp; Carry</p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">What Drives Us</p>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={v.title} className="bg-white p-8 rounded-sm border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-brand-red text-white font-black text-sm mb-5">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-bold text-navy-900 uppercase tracking-wide text-sm mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warehouse */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-80 bg-navy-900 rounded-sm overflow-hidden">
              <Image
                src="/images/warehouse.png"
                alt="Cleveland Wholesale Cash & Carry warehouse exterior"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Our Operations</p>
              <h2 className="section-title mb-6">A Warehouse Built for Your Business</h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Our Northeast Ohio warehouse is stocked daily with the products your business needs. Walk the floor, fill your cart, and check out — or place a delivery order and let us come to you.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We maintain real-time inventory across all 6,000+ products, so what you see is what&apos;s available. No back-ordered surprises, no substitutions without your approval.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/become-a-customer" className="btn-primary">Become a Customer</Link>
                <Link href="/contact" className="btn-outline">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
