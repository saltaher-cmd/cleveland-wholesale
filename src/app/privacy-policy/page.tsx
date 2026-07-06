import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Cleveland Wholesale Cash & Carry — how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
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
          <p className="text-brand-red text-xs font-bold tracking-[0.25em] uppercase mb-3">Legal</p>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl">
            Privacy Policy
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">
            Last updated: July 2026
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="py-24 bg-white">
        <div className="container-wide max-w-3xl">
          <div className="prose prose-lg text-gray-600 leading-relaxed space-y-8">
            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Overview</h2>
              <p>
                Cleveland Wholesale Cash &amp; Carry (&quot;Cleveland Wholesale,&quot; &quot;we,&quot; &quot;us&quot;) respects your privacy. This policy explains what information we collect through this website, how we use it, and the choices you have. It applies only to clevelandwholesale.com and not to our separate mobile ordering platform, which has its own terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Information We Collect</h2>
              <p>
                We collect information you voluntarily submit through our Contact and Become-a-Customer forms, including your name, business name, phone number, email address, business address, business type, and any message or details you choose to share. We do not require you to create an account or provide payment information to use this website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">How We Use Your Information</h2>
              <p>
                We use the information you submit to respond to your inquiry, evaluate wholesale account applications, and communicate with you about your account or order. We do not sell, rent, or share your information with third parties for their own marketing purposes.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Third-Party Services</h2>
              <p>
                Form submissions on this site are processed by Formspree, a third-party form service, which delivers your submission to our team by email. Formspree&apos;s handling of that data is governed by its own privacy policy. We also embed Google Maps to show our warehouse location and delivery coverage area, which is subject to Google&apos;s privacy policy.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Cookies</h2>
              <p>
                This website does not currently use analytics or advertising cookies. If that changes, we will update this policy to describe what is collected and how to opt out.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Data Retention &amp; Security</h2>
              <p>
                We retain form submissions only as long as needed to respond to your inquiry or maintain your account records, and we take reasonable measures to protect the information you share with us. No method of electronic transmission or storage is completely secure, so we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Your Choices</h2>
              <p>
                You can ask us to access, correct, or delete the personal information we hold about you by contacting us using the information below. We will respond to reasonable requests within a reasonable timeframe.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Contact Us</h2>
              <p>
                Questions about this policy or your information can be directed to us at{" "}
                <a href="mailto:sales@clevelandwholesale.com" className="text-brand-red hover:underline font-semibold">sales@clevelandwholesale.com</a>{" "}
                or 216-391-2274.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-navy-900 mb-3">Changes to This Policy</h2>
              <p>
                We may update this policy from time to time. Changes will be posted on this page with an updated revision date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
