"use client";

import { useState, FormEvent } from "react";
import { FORMSPREE_ENDPOINT } from "@/lib/forms";

export default function ContactForm() {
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
        <h3 className="text-xl font-black text-navy-900 mb-2">Message Sent</h3>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Thanks for reaching out — our team will get back to you within 1 business day.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="_subject" value="New contact form submission — Cleveland Wholesale" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Your Name <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="Full Name"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Business Name <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            name="business"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white"
            placeholder="Your Business"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-bold text-navy-900 uppercase tracking-wide mb-2">
            Phone <span className="text-brand-red">*</span>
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
            Email <span className="text-brand-red">*</span>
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
          Message <span className="text-brand-red">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 transition-colors bg-gray-50 focus:bg-white resize-none"
          placeholder="Tell us how we can help — account questions, product inquiries, delivery information, or anything else..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-brand-red-dark bg-brand-red/5 border border-brand-red/20 rounded-sm px-4 py-3">
          Something went wrong sending your message. Please try again, or call us at 216-391-2274.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-4 bg-brand-red text-white font-black uppercase tracking-wide text-sm rounded-sm hover:bg-brand-red-dark transition-all duration-150 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
