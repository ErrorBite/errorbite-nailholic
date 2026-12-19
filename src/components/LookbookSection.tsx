"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Sparkles, X } from "lucide-react";
import { assetPath } from "@/lib/assets";
import {
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_ITEMS,
  LookCategory,
  LookbookItem,
} from "@/data/studio";

interface LookbookSectionProps {
  onBookLook: (look: LookbookItem) => void;
}

export default function LookbookSection({ onBookLook }: LookbookSectionProps) {
  const [activeCategory, setActiveCategory] = useState<LookCategory>("All");
  const [selectedLook, setSelectedLook] = useState<LookbookItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return LOOKBOOK_ITEMS;
    return LOOKBOOK_ITEMS.filter(
      (item) =>
        item.category === activeCategory || item.tags.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section id="lookbook" className="py-20 sm:py-28 max-w-7xl mx-auto px-5 sm:px-8">
      {/* Header + Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.24em] text-champagne-deep font-semibold">
            Curated Lookbook
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-tight">
            Signature Finishes &amp;{" "}
            <span className="italic font-normal">Bespoke Sets</span>
          </h2>
          <p className="text-sm sm:text-base text-umber">
            Tap any set to inspect the color palette, shape, and artist notes—or
            reserve that exact look in seconds.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LOOKBOOK_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition-all border ${
                  active
                    ? "bg-espresso text-ivory border-espresso shadow-editorial-sm"
                    : "bg-alabaster text-umber hairline-border hover:border-espresso/40 hover:text-espresso"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lookbook Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedLook(item)}
              className="group cursor-pointer rounded-3xl border hairline-border bg-alabaster overflow-hidden hover:shadow-editorial transition-all duration-300 flex flex-col"
            >
              <div className={`relative overflow-hidden bg-linen ${item.aspectClass}`}>
                <img
                  src={assetPath(item.image)}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full glass-ivory border hairline-border text-[10px] uppercase tracking-[0.18em] text-espresso">
                  {item.category}
                </div>
                <div className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-espresso/90 text-ivory flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif text-xl text-espresso group-hover:text-champagne-deep transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-umber mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t hairline-border flex items-center justify-between text-[11px] text-umber">
                  <span>{item.shape}</span>
                  <span className="font-medium text-espresso">{item.estimate}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLook(null)}
            className="fixed inset-0 z-50 bg-espresso/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl bg-alabaster border hairline-border shadow-editorial overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                aria-label="Close look details"
                onClick={() => setSelectedLook(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-alabaster/90 border hairline-border flex items-center justify-center text-espresso hover:bg-linen transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-6 bg-linen aspect-[3/4] md:aspect-auto">
                <img
                  src={assetPath(selectedLook.image)}
                  alt={selectedLook.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-champagne-deep font-semibold">
                    <Sparkles className="w-3 h-3" />
                    <span>{selectedLook.category} Look</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl text-espresso">
                      {selectedLook.title}
                    </h3>
                    <p className="text-sm text-umber mt-1">
                      {selectedLook.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-espresso/85 leading-relaxed bg-linen/70 rounded-2xl p-4 border hairline-border">
                    {selectedLook.artistNote}
                  </p>

                  {/* Swatches */}
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-umber mb-2.5">
                      Shade Palette
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {selectedLook.swatches.map((swatch) => (
                        <div
                          key={swatch.name}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full border hairline-border bg-ivory text-xs text-espresso"
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-espresso/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t hairline-border space-y-4">
                  <div className="flex items-center justify-between text-xs text-umber">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-champagne" />
                      {selectedLook.duration} · {selectedLook.shape}
                    </span>
                    <span className="font-serif text-xl text-espresso font-semibold">
                      {selectedLook.estimate}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const look = selectedLook;
                      setSelectedLook(null);
                      onBookLook(look);
                    }}
                    className="w-full py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-champagne-deep transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Book This Look</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
