import { ShieldCheck, Star } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { CRAFT_PILLARS, REVIEWS, STUDIO_INFO } from "@/data/studio";

export default function CraftAndReviews() {
  return (
    <section id="craft" className="py-20 sm:py-28 max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
      {/* Studio Sanctuary + Craft Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden border hairline-border bg-linen shadow-editorial aspect-[4/3]">
            <img
              src={assetPath("/images/studio-interior.jpg")}
              alt="Sunlit interior of Nailholic Studio with limewash walls, travertine bar, and cream boucle chairs"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto glass-ivory border hairline-border rounded-2xl px-4 py-3 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-champagne-deep shrink-0" />
              <div className="text-xs">
                <p className="font-medium text-espresso">
                  Autoclave Sterilized Tools
                </p>
                <p className="text-umber">
                  Sealed fresh for every single appointment
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-champagne-deep font-semibold">
              The Craft &amp; Sanctuary
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-tight">
              Unhurried Rituals,{" "}
              <span className="italic font-normal">Spotless Precision.</span>
            </h2>
            <p className="text-sm sm:text-base text-umber leading-relaxed">
              Tucked between Lanes 4 and 5 in Koregaon Park, our studio is built
              for calm conversations, soft daylight, and nail work that wears
              beautifully for weeks.
            </p>
          </div>

          <div className="divide-y hairline-border border-t hairline-border">
            {CRAFT_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-5 flex gap-5">
                <span className="font-serif text-2xl italic text-champagne-deep shrink-0">
                  {pillar.number}
                </span>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl text-espresso">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-umber leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Client Love / 5.0 Rating Strip */}
      <div className="space-y-8 pt-6 border-t hairline-border">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-champagne-deep font-semibold">
              Guest Impressions
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-espresso">
              Rated {STUDIO_INFO.rating} Stars Across {STUDIO_INFO.reviewCount}{" "}
              <span className="italic font-normal">Pune Visits</span>
            </h3>
          </div>
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-linen border hairline-border text-xs text-espresso">
            <Star className="w-3.5 h-3.5 fill-champagne text-champagne" />
            <span>Verified Koregaon Park Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="rounded-3xl bg-alabaster border hairline-border p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-editorial-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-champagne text-champagne"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-umber">
                    {review.tag}
                  </span>
                </div>
                <p className="font-serif text-xl text-espresso leading-snug">
                  “{review.quote}”
                </p>
              </div>

              <footer className="pt-4 border-t hairline-border flex items-center justify-between text-xs">
                <span className="font-medium text-espresso">{review.author}</span>
                <span className="text-umber">{review.service}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
