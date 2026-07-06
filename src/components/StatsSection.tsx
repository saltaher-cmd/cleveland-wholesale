"use client";
import { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface Stat {
  value: string;
  label: string;
  sub?: string;
  icon: React.ReactNode;
}

function Counter({ target, suffix, duration = 2200, noComma = false }: { target: number; suffix: string; duration?: number; noComma?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true); },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!triggered) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [triggered, target, duration]);

  return (
    <span ref={ref}>
      {noComma ? count.toString() : count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats: Stat[] = [
  {
    value: "6000+",
    label: "Products in Stock",
    sub: "Across all categories",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    value: "1982",
    label: "Year Established",
    sub: "42+ years of service",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    value: "40+",
    label: "Years in Business",
    sub: "Family-owned & operated",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    value: "500+",
    label: "Active Accounts",
    sub: "Businesses served",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    value: "5",
    label: "Delivery Fleet",
    sub: "Trucks on the road",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    value: "NE",
    label: "Ohio Coverage",
    sub: "Northeast Ohio region",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

function parseValue(v: string) {
  const m = v.match(/^(\d+)(\D*)$/);
  return m ? { num: parseInt(m[1]), suffix: m[2] } : null;
}

const NO_COMMA_STATS = new Set(["Year Established"]);

export default function StatsSection() {
  return (
    <section className="bg-cwcc-dark border-y border-cwcc-border relative overflow-hidden">
      <div className="absolute inset-0 red-grid opacity-60" />
      <div className="container-wide relative z-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-cwcc-border">
          {stats.map((stat, i) => {
            const parsed = parseValue(stat.value);
            return (
              <ScrollReveal key={stat.label} delay={i * 60} direction="up">
                <div className="bg-cwcc-dark p-6 lg:p-8 text-center group hover:bg-cwcc-charcoal transition-colors duration-300">
                  <div className="inline-flex items-center justify-center w-9 h-9 text-brand-red mb-4 bg-brand-red/10 border border-brand-red/20 rounded-sm group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    {stat.icon}
                  </div>
                  <p className="text-3xl lg:text-4xl font-black text-white mb-1 tabular-nums">
                    {parsed ? (
                      <><Counter target={parsed.num} suffix={parsed.suffix} noComma={NO_COMMA_STATS.has(stat.label)} />{" "}</>
                    ) : (
                      stat.value
                    )}
                  </p>
                  <p className="text-[11px] font-bold text-white/50 uppercase tracking-[0.15em] mb-1">{stat.label}</p>
                  {stat.sub && <p className="text-[10px] text-white/25 tracking-wide">{stat.sub}</p>}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
