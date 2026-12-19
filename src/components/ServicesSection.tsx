"use client";

import { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceItem } from "@/data/studio";

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem, categoryLabel: string) => void;
}

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  const [activeTabId, setActiveTabId] = useState(SERVICE_CATEGORIES[0].id);

  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeTabId) ??
    SERVICE_CATEGORIES[0];

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-linen/55 border-y hairline-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-champagne-deep font-semibold">
            Treatment Menu
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-espresso">
            The Studio <span className="italic font-normal">Ledger</span>
          </h2>
          <p className="text-sm sm:text-base text-umber">
            Indicative starting rates for our Koregaon Park flagship. Final
            pricing is confirmed after your shape &amp; art consultation.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {SERVICE_CATEGORIES.map((category) => {
            const active = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveTabId(category.id)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all border ${
                  active
                    ? "bg-espresso text-ivory border-espresso shadow-editorial-sm"
                    : "bg-alabaster text-umber hairline-border hover:text-espresso hover:border-espresso/40"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Ledger Card */}
        <div className="rounded-3xl bg-alabaster border hairline-border shadow-editorial-sm p-6 sm:p-10">
          <div className="pb-6 mb-2 border-b hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-serif text-2xl sm:text-3xl text-espresso">
              {activeCategory.label}
            </h3>
            <p className="text-xs sm:text-sm text-umber italic font-serif">
              {activeCategory.tagline}
            </p>
          </div>

          <div className="divide-y hairline-border">
            {activeCategory.items.map((item) => (
              <div
                key={item.name}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h4 className="font-serif text-xl sm:text-2xl text-espresso group-hover:text-champagne-deep transition-colors">
                      {item.name}
                    </h4>
                    {item.popular && (
                      <span className="px-2.5 py-0.5 rounded-full bg-blush/55 text-espresso text-[10px] uppercase tracking-[0.16em] font-medium">
                        Guest Favorite
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-umber leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                  <div className="text-left sm:text-right">
                    <div className="font-serif text-xl sm:text-2xl text-espresso font-semibold">
                      {item.price}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[11px] text-umber">
                      <Clock className="w-3 h-3 text-champagne" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(item, activeCategory.label)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border hairline-border bg-ivory text-xs uppercase tracking-[0.14em] text-espresso hover:bg-espresso hover:text-ivory hover:border-espresso transition-colors"
                  >
                    <span>Select</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
