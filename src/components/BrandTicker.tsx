"use client";

const brands = [
  "Red Bull", "Monster Energy", "Coca-Cola", "Pepsi", "Gatorade",
  "Marlboro", "Newport", "Camel", "Swisher Sweets", "Dutch Masters",
  "Snickers", "Skittles", "Reese's", "Kit Kat", "Trolli",
  "Pringles", "Takis",
  "Modelo", "Corona", "Heineken", "White Claw", "Twisted Tea",
  "5-hour Energy", "Celsius", "Prime", "Reign", "Bang",
  "Tide", "Febreze", "Lysol", "Bounty", "Charmin",
  "Slim Jim", "Jack Link's", "Old Spice", "Gillette", "Bic",
];

export default function BrandTicker() {
  // Double the list so the loop is seamless
  const items = [...brands, ...brands];

  return (
    <div className="bg-navy-900 border-y border-navy-800 overflow-hidden py-3 select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((brand, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-6 text-xs font-bold text-gray-400 uppercase tracking-[0.15em]">
            <span className="w-1 h-1 rounded-full bg-brand-red flex-shrink-0" />
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
