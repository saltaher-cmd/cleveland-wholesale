import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Customer Portal | Secure Account Login",
  description:
    "Cleveland Wholesale customer portal. Log in to place orders, view invoices, check account balance, and manage your wholesale account.",
};

const ORDERING_PLATFORM_URL = "https://clevelandwholesale.ziizii.io/";

const portalFeatures = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: "Place Orders",
    desc: "Browse inventory and submit orders 24/7.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    title: "Order History",
    desc: "View and re-order from previous purchases.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    title: "Account Balance",
    desc: "Check your current balance and payment status.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
      </svg>
    ),
    title: "Download Invoices",
    desc: "Access and download invoices for your records.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    title: "Weekly Specials",
    desc: "View exclusive pricing and this week's deals.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: "Manage Account",
    desc: "Update contact info, delivery preferences, and more.",
  },
];

export default function CustomerLoginPage() {
  return (
    <>
      {/* Dark hero section */}
      <section className="relative min-h-screen flex items-center bg-navy-950 overflow-hidden pt-20">
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/95 to-navy-950" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-red/3 to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />

        <div className="container-wide relative z-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: portal card */}
            <div>
              {/* Security badge */}
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 mb-8">
                <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-emerald-400 text-xs font-bold tracking-[0.15em] uppercase">
                  Secure Customer Portal
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-4 leading-tight">
                Customer<br />
                <span className="text-brand-red">Portal</span>
              </h1>
              <p className="text-gray-300 text-xl leading-relaxed mb-10 max-w-lg">
                Existing Cleveland Wholesale customers can securely access our ordering platform to place orders and manage their account.
              </p>

              {/* Main login card */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-8 max-w-md">
                <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/10">
                  <div className="w-10 h-10 rounded-sm bg-brand-red flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Cleveland Wholesale</p>
                    <p className="text-gray-400 text-xs">Ordering Platform</p>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Click below to be redirected to our secure ordering platform. Use your Cleveland Wholesale account credentials to log in.
                </p>

                {/* Platform login button */}
                <a
                  href={ORDERING_PLATFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-brand-red text-white font-black uppercase tracking-wide text-sm rounded-sm hover:bg-brand-red-dark transition-all duration-150 shadow-xl hover:shadow-brand-red/25 hover:-translate-y-0.5 group"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Login to Ordering Platform
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>

                <p className="text-center text-gray-500 text-xs mt-4">
                  You will be redirected to our secure ordering platform.
                </p>
              </div>

              {/* New customer prompt */}
              <div className="mt-6 p-5 border border-navy-700 rounded-sm max-w-md">
                <p className="text-gray-400 text-sm mb-3">
                  <span className="text-white font-semibold">Need an account?</span> New customers can apply to work with Cleveland Wholesale.
                </p>
                <Link
                  href="/become-a-customer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-red hover:text-brand-red-light transition-colors uppercase tracking-wide"
                >
                  Apply for a Wholesale Account
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right: feature grid */}
            <div className="hidden lg:block">
              <p className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">Portal Features</p>
              <div className="grid grid-cols-2 gap-4">
                {portalFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="p-5 border border-navy-700 hover:border-navy-600 rounded-sm bg-navy-900/50 hover:bg-navy-800/50 transition-all duration-200 group"
                  >
                    <div className="w-9 h-9 rounded-sm bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center mb-3 group-hover:bg-brand-red group-hover:text-white transition-all duration-200">
                      {feature.icon}
                    </div>
                    <h3 className="text-white font-bold text-sm mb-1">{feature.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>

              {/* Support note */}
              <div className="mt-6 p-5 bg-navy-900 border border-navy-700 rounded-sm">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <div>
                    <p className="text-white text-sm font-semibold mb-1">Need Help Logging In?</p>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      Contact our team at <span className="text-brand-red font-semibold">216-391-2274</span> or{" "}
                      <Link href="/contact" className="text-brand-red hover:underline font-semibold">send us a message</Link>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile feature cards (visible on mobile only) */}
      <section className="py-16 bg-navy-900 lg:hidden">
        <div className="container-wide">
          <p className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase mb-6 text-center">Portal Features</p>
          <div className="grid grid-cols-2 gap-3">
            {portalFeatures.map((feature) => (
              <div key={feature.title} className="p-4 border border-navy-700 rounded-sm bg-navy-800">
                <div className="w-8 h-8 rounded-sm bg-brand-red/10 text-brand-red flex items-center justify-center mb-3">
                  {feature.icon}
                </div>
                <h3 className="text-white font-bold text-xs mb-1">{feature.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
