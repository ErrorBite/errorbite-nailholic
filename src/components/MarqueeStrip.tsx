import { MARQUEE_ITEMS } from "@/data/studio";

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="border-y hairline-border bg-linen/70 py-3.5 overflow-hidden select-none">
      <div className="flex w-max animate-marquee">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 px-6 text-xs uppercase tracking-[0.24em] text-umber whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="text-champagne text-[10px]" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
