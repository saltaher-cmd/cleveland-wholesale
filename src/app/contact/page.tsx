import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Cleveland Wholesale Cash & Carry",
  description:
    "Contact Cleveland Wholesale Cash & Carry. Reach our sales team by phone, email, or using our online contact form.",
};

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "216-391-2274",
    sub: "Call or text our sales team",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "sales@clevelandwholesale.com",
    sub: "We respond within 1 business day",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Address",
    value: "3341 Superior Ave, Cleveland, OH 44114",
    sub: "Northeast Ohio Warehouse",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Business Hours",
    value: "Mon–Sat 6:00am–6:00pm · Closed Sunday",
    sub: "Warehouse & office hours",
  },
];

export default function ContactPage() {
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
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Get in Touch</p>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            Let&apos;s Talk<br />
            <span className="text-brand-red">Business.</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">
            Whether you&apos;re looking to open an account, have a question about an order, or want to learn more about what we carry — our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-4">Our Information</p>
              <h2 className="text-2xl font-black text-navy-900 mb-8">Reach Us Directly</h2>

              <div className="flex flex-col gap-5">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-start gap-4 p-5 bg-gray-50 border border-gray-100 rounded-sm">
                    <div className="w-12 h-12 rounded-sm bg-navy-900 text-brand-red flex items-center justify-center flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{info.label}</p>
                      <p className="font-bold text-navy-900">{info.value}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{info.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick links */}
              <div className="mt-8 p-6 bg-navy-950 rounded-sm">
                <p className="text-white font-bold text-sm mb-4">Quick Links</p>
                <div className="flex flex-col gap-3">
                  <Link href="/become-a-customer" className="flex items-center justify-between text-sm text-gray-300 hover:text-brand-red transition-colors group">
                    <span>Apply for a Wholesale Account</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link href="/customer-login" className="flex items-center justify-between text-sm text-gray-300 hover:text-brand-red transition-colors group">
                    <span>Customer Portal Login</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link href="/delivery-area" className="flex items-center justify-between text-sm text-gray-300 hover:text-brand-red transition-colors group">
                    <span>View Delivery Area</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-sm bg-brand-red flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-navy-900">Send Us a Message</h2>
                    <p className="text-xs text-gray-400">We&apos;ll get back to you within 1 business day</p>
                  </div>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
