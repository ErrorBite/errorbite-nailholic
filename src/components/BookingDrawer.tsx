"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Instagram,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import {
  NAIL_SHAPES,
  SERVICE_CATEGORIES,
  STUDIO_INFO,
  TIME_SLOTS,
} from "@/data/studio";

export interface BookingPrefill {
  serviceName?: string;
  lookTitle?: string;
  shape?: string;
}

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefill: BookingPrefill | null;
}

const ALL_SERVICE_NAMES = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => item.name)
);

export default function BookingDrawer({
  isOpen,
  onClose,
  prefill,
}: BookingDrawerProps) {
  const [guestName, setGuestName] = useState("");
  const [service, setService] = useState(ALL_SERVICE_NAMES[0]);
  const [shape, setShape] = useState(NAIL_SHAPES[0]);
  const [dayChoice, setDayChoice] = useState("This Weekend");
  const [timeSlot, setTimeSlot] = useState("04:00 PM");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefill?.serviceName) {
      setService(prefill.serviceName);
    }
    if (prefill?.lookTitle) {
      setService(`Custom Set: ${prefill.lookTitle}`);
    }
    if (prefill?.shape) {
      const matched = NAIL_SHAPES.find((s) =>
        prefill.shape?.toLowerCase().includes(s.toLowerCase().split(" ")[0])
      );
      if (matched) setShape(matched);
    }
  }, [prefill]);

  const inquiryMessage = useMemo(() => {
    const lines = [
      "Hi Nailholic Studio (Koregaon Park)! ✨",
      `I'd love to book an appointment${guestName.trim() ? ` for ${guestName.trim()}` : ""}.`,
      `• Service / Look: ${service}`,
      `• Preferred Shape: ${shape}`,
      `• Preferred Day & Time: ${dayChoice} around ${timeSlot}`,
    ];
    if (notes.trim()) {
      lines.push(`• Note: ${notes.trim()}`);
    }
    lines.push("Could you please confirm slot availability?");
    return lines.join("\n");
  }, [guestName, service, shape, dayChoice, timeSlot, notes]);

  const whatsappHref = `https://wa.me/${
    STUDIO_INFO.whatsappNumber
  }?text=${encodeURIComponent(inquiryMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-espresso/45 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-lg bg-alabaster border-l hairline-border shadow-editorial flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b hairline-border flex items-center justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-champagne-deep font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Koregaon Park Flagship
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-espresso mt-0.5">
                  Reserve Your Chair
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close booking drawer"
                onClick={onClose}
                className="w-9 h-9 rounded-full border hairline-border bg-ivory flex items-center justify-center text-espresso hover:bg-linen transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-[0.18em] text-umber block">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g., Ananya"
                  className="w-full px-4 py-2.5 rounded-2xl border hairline-border bg-ivory text-sm text-espresso placeholder:text-umber/50 focus:outline-none focus:border-champagne"
                />
              </div>

              {/* Service / Look */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-[0.18em] text-umber block">
                  Selected Service or Look
                </label>
                <select
                  value={
                    ALL_SERVICE_NAMES.includes(service) ? service : "__custom__"
                  }
                  onChange={(e) => {
                    if (e.target.value !== "__custom__") {
                      setService(e.target.value);
                    }
                  }}
                  className="w-full px-4 py-2.5 rounded-2xl border hairline-border bg-ivory text-sm text-espresso focus:outline-none focus:border-champagne"
                >
                  {!ALL_SERVICE_NAMES.includes(service) && (
                    <option value="__custom__">{service}</option>
                  )}
                  {ALL_SERVICE_NAMES.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nail Shape */}
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.18em] text-umber block">
                  Preferred Nail Shape
                </label>
                <div className="flex flex-wrap gap-2">
                  {NAIL_SHAPES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShape(s)}
                      className={`px-3.5 py-1.5 rounded-full text-xs border transition-all ${
                        shape === s
                          ? "bg-espresso text-ivory border-espresso"
                          : "bg-ivory text-umber hairline-border hover:text-espresso"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Day + Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] uppercase tracking-[0.18em] text-umber block">
                    Preferred Day
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {["Today", "Tomorrow", "This Weekend"].map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setDayChoice(day)}
                        className={`px-3 py-1.5 rounded-full text-xs border transition-all ${
                          dayChoice === day
                            ? "bg-espresso text-ivory border-espresso"
                            : "bg-ivory text-umber hairline-border hover:text-espresso"
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-[0.18em] text-umber block">
                    Preferred Time
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-2 rounded-2xl border hairline-border bg-ivory text-sm text-espresso focus:outline-none focus:border-champagne"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-[0.18em] text-umber block">
                  Inspo / Removal Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Need existing gel removal, bridal trial, or custom color matching..."
                  className="w-full px-4 py-2.5 rounded-2xl border hairline-border bg-ivory text-sm text-espresso placeholder:text-umber/50 focus:outline-none focus:border-champagne resize-none"
                />
              </div>

              {/* Live Inquiry Preview */}
              <div className="rounded-2xl bg-linen/70 border hairline-border p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-umber font-semibold">
                    Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-[11px] text-champagne-deep hover:text-espresso transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs text-espresso/85 leading-relaxed">
                  {inquiryMessage}
                </pre>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-5 border-t hairline-border bg-ivory space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-champagne-deep transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="py-2.5 px-4 rounded-full border hairline-border bg-alabaster text-xs text-espresso hover:border-espresso/40 transition-colors flex items-center justify-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied DM!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-champagne-deep" />
                      <span>Copy for IG DM</span>
                    </>
                  )}
                </button>

                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-full border hairline-border bg-alabaster text-xs text-espresso hover:border-espresso/40 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5 text-champagne-deep" />
                  <span>Open Instagram</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
