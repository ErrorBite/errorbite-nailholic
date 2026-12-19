import { Instagram, MapPin, Sparkles } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory/90 py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-ivory/15">
          <div>
            <p className="font-serif text-3xl tracking-[0.06em] text-ivory">
              NAILHOLIC
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-ivory/60 mt-1">
              The Nail Art Studio · Koregaon Park, Pune
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-ivory/75">
            <a href="#lookbook" className="hover:text-ivory transition-colors">
              Lookbook
            </a>
            <a href="#services" className="hover:text-ivory transition-colors">
              Services
            </a>
            <a href="#craft" className="hover:text-ivory transition-colors">
              The Craft
            </a>
            <a href="#visit" className="hover:text-ivory transition-colors">
              Visit
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nailholic Instagram"
              className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-ivory hover:text-espresso transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nailholic Google Maps"
              className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-ivory hover:text-espresso transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/60">
          <p>
            Shop No. 2 &amp; 3, Anuraya Complex, North Main Road, Koregaon Park,
            Pune 411001 · Open Daily 10 AM – 10 PM
          </p>

          {/* Subtle Pitch Credit Pill */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-ivory/20 bg-ivory/5 text-ivory/80 text-[11px] tracking-[0.06em]">
            <Sparkles className="w-3 h-3 text-champagne" />
            <span>Demo Concept by ErrorBite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
