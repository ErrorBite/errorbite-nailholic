import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  Phone,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

interface VisitSectionProps {
  onOpenBooking: () => void;
}

export default function VisitSection({ onOpenBooking }: VisitSectionProps) {
  return (
    <section
      id="visit"
      className="py-20 sm:py-28 bg-linen/60 border-t hairline-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Info Card */}
        <div className="lg:col-span-5 rounded-3xl bg-alabaster border hairline-border p-7 sm:p-10 shadow-editorial-sm flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.24em] text-champagne-deep font-semibold">
                Visit The Flagship
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-espresso">
                Koregaon Park, <span className="italic font-normal">Pune</span>
              </h2>
            </div>

            <div className="space-y-5 text-sm text-umber">
              <div className="flex gap-3.5 items-start">
                <MapPin className="w-4 h-4 text-champagne-deep mt-1 shrink-0" />
                <div className="space-y-0.5 text-espresso/90 leading-relaxed">
                  {STUDIO_INFO.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <Clock className="w-4 h-4 text-champagne-deep mt-1 shrink-0" />
                <div>
                  <p className="text-espresso font-medium">
                    {STUDIO_INFO.hoursLabel}
                  </p>
                  <p>{STUDIO_INFO.hoursTime}</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <Phone className="w-4 h-4 text-champagne-deep mt-1 shrink-0" />
                <div>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="text-espresso font-medium hover:text-champagne-deep transition-colors"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-umber">
                    Call or WhatsApp for same-day slot availability
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t hairline-border">
            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-champagne-deep transition-colors flex items-center justify-center gap-2"
            >
              <span>Request Appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={STUDIO_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full border hairline-border bg-ivory text-xs text-espresso hover:border-espresso/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-champagne-deep" />
                <span>Directions</span>
              </a>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full border hairline-border bg-ivory text-xs text-espresso hover:border-espresso/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5 text-champagne-deep" />
                <span>@nailholic.studio</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Map Frame */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden border hairline-border bg-alabaster shadow-editorial-sm min-h-[340px] lg:min-h-[460px] relative">
          <iframe
            title="Nailholic Koregaon Park Pune Location Map"
            src={STUDIO_INFO.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[340px] lg:min-h-[460px] border-0 grayscale-[25%] contrast-[0.95]"
          />
        </div>
      </div>
    </section>
  );
}
