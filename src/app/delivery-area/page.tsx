import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delivery Area | Northeast Ohio Wholesale Delivery",
  description:
    "Cleveland Wholesale delivers throughout Northeast Ohio. Learn about our delivery routes and warehouse pickup options.",
};

const coverageAreas = [
  "Cleveland", "Akron", "Canton", "Youngstown", "Lorain", "Elyria",
  "Parma", "Euclid", "Lakewood", "Mentor", "Strongsville", "Medina",
  "Massillon", "Warren", "Ashtabula", "Sandusky", "Painesville",
  "Solon", "Beachwood", "Brunswick", "North Olmsted", "Westlake",
];

export default function DeliveryAreaPage() {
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
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Service Area</p>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            Warehouse Pickup &amp;<br />
            <span className="text-brand-red">Local Delivery.</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">
            Cleveland Wholesale serves businesses throughout Northeast Ohio with reliable scheduled delivery and easy warehouse pickup at our facility.
          </p>
        </div>
      </section>

      {/* Options */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
            {/* Warehouse pickup */}
            <div className="p-10 bg-navy-950 rounded-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-sm bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-white font-black text-xl">Warehouse Pickup</h2>
                  <p className="text-brand-red text-xs font-bold uppercase tracking-wide">Cash &amp; Carry</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Walk into our Northeast Ohio warehouse during business hours, browse our stocked shelves, and check out on the spot. No appointment needed. Forklift-assisted loading available for pallet orders.
              </p>
              <ul className="space-y-3">
                {[
                  "No minimum order for walk-ins",
                  "Open to registered wholesale accounts",
                  "Forklift-assisted pallet loading",
                  "Same-day availability on stocked items",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-brand-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Local delivery */}
            <div className="p-10 bg-gray-50 border border-gray-100 rounded-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-sm bg-navy-900 flex items-center justify-center text-brand-red">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-navy-900 font-black text-xl">Local Delivery</h2>
                  <p className="text-brand-red text-xs font-bold uppercase tracking-wide">Northeast Ohio Routes</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our delivery fleet runs regular routes throughout Northeast Ohio. Get your order delivered directly to your business on a scheduled basis. Contact us to get added to a delivery route in your area.
              </p>
              <ul className="space-y-3">
                {[
                  "Regular scheduled delivery routes",
                  "Cover Northeast Ohio region",
                  "Reliable weekly delivery windows",
                  "Contact us to schedule your route",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-brand-red flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map + coverage areas */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Map */}
            <div className="lg:col-span-3 relative h-96 bg-navy-900 rounded-sm overflow-hidden">
              <iframe
                src="https://www.google.com/maps?q=3341+Superior+Ave,+Cleveland,+OH+44114&z=9&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cleveland Wholesale Cash & Carry warehouse location and Northeast Ohio delivery region"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 bg-navy-950/90 backdrop-blur-sm border border-navy-700 rounded-sm px-5 py-3">
                <p className="text-gray-300 text-xs">
                  <span className="text-white font-bold">3341 Superior Ave, Cleveland, OH 44114</span> — don&apos;t see your city listed? Contact us.
                </p>
                <Link href="/contact" className="btn-primary text-xs whitespace-nowrap">
                  Confirm Your Area
                </Link>
              </div>
            </div>

            {/* Coverage areas */}
            <div className="lg:col-span-2">
              <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Coverage Areas</p>
              <h3 className="text-2xl font-black text-navy-900 mb-5">We Serve These Areas &amp; More</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {coverageAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 rounded-sm font-semibold"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Don&apos;t see your city? Contact us — we may still be able to serve your area or add you to an upcoming route.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-950">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to Get Deliveries Started?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Apply for a wholesale account and get on our delivery schedule. It only takes a few minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/become-a-customer" className="btn-primary">Become a Customer</Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 text-white text-sm font-semibold uppercase tracking-wide rounded-sm hover:border-white transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
