import type { Metadata } from "next";
import BecomeCustomerForm from "@/components/BecomeCustomerForm";

export const metadata: Metadata = {
  title: "Become a Customer | Apply for a Wholesale Account",
  description:
    "Apply to become a Cleveland Wholesale Cash & Carry customer. Wholesale accounts for gas stations, convenience stores, smoke shops, restaurants, and vending companies in Northeast Ohio.",
};

const benefits = [
  "Access to 6,000+ wholesale products",
  "Competitive wholesale pricing",
  "Weekly specials and exclusive promotions",
  "Scheduled local delivery available",
  "Dedicated sales team support",
  "Online ordering portal access",
];

export default function BecomeACustomerPage() {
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
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Get Started</p>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            Apply for a<br />
            <span className="text-brand-red">Wholesale Account.</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">
            Join hundreds of Northeast Ohio businesses already saving with Cleveland Wholesale. Complete the form below and our team will be in touch within one business day.
          </p>
        </div>
      </section>

      {/* Form + benefits */}
      <section className="py-24 bg-gray-50">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Benefits sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-4">What You Get</p>
                <h2 className="text-2xl font-black text-navy-900 mb-6">Benefits of a Wholesale Account</h2>
                <ul className="space-y-4 mb-8">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-sm bg-brand-red flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-5 bg-navy-950 rounded-sm border border-navy-800">
                  <p className="text-white font-bold text-sm mb-2">Questions?</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    Our sales team is ready to help you get set up.
                  </p>
                  <p className="text-brand-red text-sm font-bold">216-391-2274</p>
                  <p className="text-gray-400 text-xs mt-1">Mon–Sat 6:00am–6:00pm · Closed Sunday</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-sm border border-gray-100 shadow-sm p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-sm bg-brand-red flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-navy-900">Customer Application</h2>
                    <p className="text-xs text-gray-400">All fields are required unless marked optional</p>
                  </div>
                </div>

                <BecomeCustomerForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
