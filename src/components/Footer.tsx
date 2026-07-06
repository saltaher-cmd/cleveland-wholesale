import Link from "next/link";
import Image from "next/image";

const links = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Our Products" },
    { href: "/weekly-specials", label: "Weekly Specials" },
    { href: "/delivery-area", label: "Delivery Area" },
  ],
  customers: [
    { href: "/become-a-customer", label: "Become a Customer" },
    { href: "/customer-login", label: "Customer Login" },
    { href: "/contact", label: "Contact Us" },
  ],
  categories: [
    { href: "/products", label: "Tobacco & Cigarettes" },
    { href: "/products", label: "Cigars & Wraps" },
    { href: "/products", label: "Disposable Vapes" },
    { href: "/products", label: "Candy & Snacks" },
    { href: "/products", label: "Beverages" },
    { href: "/products", label: "Household Goods" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-cwcc-black border-t border-cwcc-border">
      {/* Main */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Image
              src="/logo.png"
              alt="Cleveland Wholesale Cash & Carry"
              width={120}
              height={120}
              className="h-20 w-auto mb-6"
            />
            <p className="text-white/35 text-sm leading-relaxed mb-6">
              Northeast Ohio&apos;s trusted wholesale distributor since 1982. Family-owned, locally operated, built on relationships.
            </p>
            <div className="space-y-2.5">
              {[
                { icon: "phone", val: "216-391-2274" },
                { icon: "email", val: "sales@clevelandwholesale.com" },
                { icon: "location", val: "3341 Superior Ave, Cleveland, OH 44114" },
                { icon: "clock", val: "Mon–Sat 6:00am–6:00pm · Closed Sunday" },
              ].map((item) => (
                <div key={item.icon} className="flex items-start gap-3">
                  <svg className="w-3.5 h-3.5 text-brand-red flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon === "phone" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />}
                    {item.icon === "email" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                    {item.icon === "location" && <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></>}
                    {item.icon === "clock" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />}
                  </svg>
                  <span className="text-white/30 text-xs">{item.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.25em] mb-5 pb-3 border-b border-cwcc-border">Company</h3>
            <ul className="space-y-3">
              {links.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/40 text-sm hover:text-brand-red transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-[1px] bg-brand-red transition-all duration-200 overflow-hidden" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customers */}
          <div>
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.25em] mb-5 pb-3 border-b border-cwcc-border">For Customers</h3>
            <ul className="space-y-3">
              {links.customers.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/40 text-sm hover:text-brand-red transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-[1px] bg-brand-red transition-all duration-200 overflow-hidden" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 border border-cwcc-border bg-cwcc-charcoal">
              <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Customer Portal</p>
              <Link href="/customer-login" className="inline-flex items-center gap-2 text-brand-red text-xs font-bold uppercase tracking-widest hover:text-brand-red-light transition-colors">
                Login Now
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.25em] mb-5 pb-3 border-b border-cwcc-border">Product Categories</h3>
            <ul className="space-y-3">
              {links.categories.map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="text-white/40 text-sm hover:text-brand-red transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-[1px] bg-brand-red transition-all duration-200 overflow-hidden" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-cwcc-border">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-[11px] tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Cleveland Wholesale Cash &amp; Carry. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="text-white/20 text-[11px] tracking-widest uppercase hover:text-brand-red transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/15 text-[11px] tracking-widest uppercase">
              Family-Owned &bull; Est. 1982 &bull; Northeast Ohio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
