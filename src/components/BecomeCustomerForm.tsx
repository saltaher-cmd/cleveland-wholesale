"use client";

import { useState, FormEvent } from "react";
import { FORMSPREE_ENDPOINT } from "@/lib/forms";

export default function BecomeCustomerForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="py-16 text-center">
        <div className="w-14 h-14 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mx-auto mb-5">
          <svg className="w-7 h-7 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-black text-navy-900 mb-2">Application Received</h3>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Thanks for applying — our team will review your application and contact you within 1 business day.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="_subject" value="New wholesale account application — Cleveland Wholesale" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Business Name <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            name="business_name"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="Your Business Name"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Owner / Contact Name <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            name="contact_name"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="Your Full Name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Phone Number <span className="text-brand-red">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="(000) 000-0000"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Email Address <span className="text-brand-red">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="you@yourbusiness.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
          Business Address <span className="text-brand-red">*</span>
        </label>
        <input
          type="text"
          name="business_address"
          required
          className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
          placeholder="Street Address, City, State, ZIP"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Business Type <span className="text-brand-red">*</span>
          </label>
          <select
            name="business_type"
            required
            defaultValue=""
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white text-navy-900"
          >
            <option value="" disabled>Select Business Type</option>
            <option>Gas Station / C-Store</option>
            <option>Convenience Store</option>
            <option>Smoke Shop</option>
            <option>Restaurant / Food Service</option>
            <option>Vending Company</option>
            <option>Grocery / Supermarket</option>
            <option>Dollar / Discount Store</option>
            <option>Other Retail</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Current Supplier <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            name="current_supplier"
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="Who do you currently buy from?"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
          Estimated Weekly Order Volume <span className="text-brand-red">*</span>
        </label>
        <select
          name="weekly_volume"
          required
          defaultValue=""
          className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white text-navy-900"
        >
          <option value="" disabled>Select Estimated Volume</option>
          <option>Under $500/week</option>
          <option>$500 – $1,000/week</option>
          <option>$1,000 – $2,500/week</option>
          <option>$2,500 – $5,000/week</option>
          <option>$5,000 – $10,000/week</option>
          <option>Over $10,000/week</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
          Message <span className="text-gray-400 font-normal">(Optional)</span>
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white resize-none"
          placeholder="Tell us about your business, what products you're interested in, or any questions you have..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-brand-red-dark bg-brand-red/5 border border-brand-red/20 rounded-sm px-4 py-3">
          Something went wrong submitting your application. Please try again, or call us at 216-391-2274.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-4 bg-brand-red text-white font-black uppercase tracking-wide text-sm rounded-sm hover:bg-brand-red-dark transition-all duration-150 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Submitting..." : "Submit Application"}
      </button>
      <p className="text-xs text-center text-gray-400">
        Our team will review your application and contact you within 1 business day.
      </p>
    </form>
  );
}
