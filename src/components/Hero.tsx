"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, MapPin, Sparkles, Star } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { STUDIO_INFO } from "@/data/studio";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden editorial-grain">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-blush/30 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-7"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border hairline-border bg-alabaster/80 text-[11px] uppercase tracking-[0.2em] text-umber">
            <MapPin className="w-3.5 h-3.5 text-champagne" />
            <span>North Main Road · Koregaon Park, Pune</span>
          </div>

          <h1 className="font-serif text-[2.9rem] sm:text-6xl lg:text-[4.4rem] leading-[1.03] tracking-[-0.015em] text-espresso">
            Sculpted Quiet Luxury,{" "}
            <span className="italic font-normal text-champagne-deep">
              Painted by Hand.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-umber max-w-xl leading-relaxed">
            An intimate nail art sanctuary in the heart of Koregaon Park. From
            iridescent glazed chrome and velvet cat-eye to bespoke modern bridal
            sets—crafted with hospital-grade hygiene and unhurried precision.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-champagne-deep transition-all shadow-editorial-sm"
            >
              <span>Book Your Chair</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="#lookbook"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border hairline-border bg-alabaster text-espresso text-xs uppercase tracking-[0.18em] font-medium hover:border-espresso/40 transition-colors"
            >
              <span>Explore Lookbook</span>
            </a>
          </div>

          {/* Studio Proof Bar */}
          <div className="pt-6 border-t hairline-border grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <div className="flex items-center gap-1 text-espresso font-serif text-2xl font-semibold">
                <span>{STUDIO_INFO.rating}</span>
                <Star className="w-4 h-4 fill-champagne text-champagne" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-umber mt-0.5">
                {STUDIO_INFO.reviewCount} Reviews
              </p>
            </div>

            <div>
              <div className="font-serif text-2xl font-semibold text-espresso">
                10–10
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-umber mt-0.5">
                Open Daily
              </p>
            </div>

            <div>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col"
              >
                <span className="font-serif text-2xl font-semibold text-espresso group-hover:text-champagne-deep transition-colors flex items-center gap-1.5">
                  <Instagram className="w-4 h-4 text-champagne" />
                  <span>Studio</span>
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-umber mt-0.5 group-hover:text-espresso transition-colors">
                  @nailholic.studio
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Editorial Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="rounded-t-[180px] rounded-b-3xl overflow-hidden border hairline-border bg-linen shadow-editorial aspect-[3/4]">
              <img
                src={assetPath("/images/hero-editorial.jpg")}
                alt="Editorial manicure with glazed pearl and champagne chrome almond nails at Nailholic Studio"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating Editorial Caption Card */}
            <div className="absolute -bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:w-72 glass-ivory border hairline-border rounded-2xl p-4 shadow-editorial-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-champagne-deep font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Featured Set
                </span>
                <span className="text-[11px] text-umber">75 mins</span>
              </div>
              <p className="font-serif text-lg text-espresso mt-1">
                Pearl Glazed Champagne
              </p>
              <p className="text-xs text-umber mt-0.5">
                Almond builder overlay · Koregaon Park
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
