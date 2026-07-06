"use client";

const row1 = [
  "Coca-Cola", "Pepsi", "Monster Energy", "Red Bull", "Arizona Tea",
  "Swisher Sweets", "Backwoods", "Dutch Masters", "White Owl", "Black & Mild",
  "RAW", "Zig-Zag", "Clipper", "BIC", "Airheads", "Warheads", "Slapwoods",
  "Boss Leaf", "Lil Leafs", "Gatorade", "5-Hour Energy", "Celsius",
];

const row2 = [
  "Marlboro", "Newport", "Camel", "Pall Mall", "Kool", "Winston",
  "Pringles", "Takis", "Slim Jim",
  "Jack Link's", "Snickers", "Skittles", "Reese's", "Kit Kat", "Trolli",
  "Tide", "Febreze", "Lysol", "Bounty", "Prime", "Reign",
];

function Row({ brands, reverse = false }: { brands: string[]; reverse?: boolean }) {
  const items = [...brands, ...brands];
  return (
    <div className="flex overflow-hidden py-2">
      <div className={`flex gap-3 whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {items.map((brand, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2.5 px-4 py-2 border border-cwcc-border bg-cwcc-charcoal text-white/50 text-[11px] font-bold uppercase tracking-[0.15em] hover:border-brand-red/40 hover:text-white/80 transition-colors duration-200 cursor-default select-none"
          >
            <span className="w-1 h-1 rounded-full bg-brand-red flex-shrink-0" />
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function BrandCarousel() {
  return (
    <section className="bg-cwcc-black border-b border-cwcc-border py-10 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-cwcc-black via-transparent to-cwcc-black pointer-events-none z-10" />
      <div className="mb-6 text-center">
        <span className="section-label">Brands We Carry</span>
      </div>
      <div className="space-y-3">
        <Row brands={row1} />
        <Row brands={row2} reverse />
      </div>
    </section>
  );
}
