"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: string;
  label: string;
  sub: string;
}

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [triggered, target, duration]);
  return count;
}

export default function StatCounter({ value, label, sub }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  // Parse numeric part and suffix (e.g. "42+" → 42, "+")
  const match = value.match(/^([\d,]+)(.*)$/);
  const numeric = match ? parseInt(match[1].replace(/,/g, "")) : null;
  const suffix = match ? match[2] : "";

  const count = useCountUp(numeric ?? 0, 2000, triggered);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const display = numeric !== null
    ? (count >= 1000 ? count.toLocaleString() : count) + suffix
    : value;

  return (
    <div ref={ref} className="py-8 px-6 text-center">
      <p className="text-3xl md:text-4xl font-black text-brand-red mb-1">{display}</p>
      <p className="text-white font-semibold text-sm tracking-wide uppercase mb-0.5">{label}</p>
      <p className="text-gray-500 text-xs">{sub}</p>
    </div>
  );
}
