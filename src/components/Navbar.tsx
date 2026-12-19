"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

interface NavbarProps {
  onOpenBooking: () => void;
}

function getStudioOpenStatus(): { isOpen: boolean; label: string } {
  try {
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const istDate = new Date(istString);
    const hour = istDate.getHours();
    const isOpen =
      hour >= STUDIO_INFO.openHourIST && hour < STUDIO_INFO.closeHourIST;
    return {
      isOpen,
      label: isOpen ? "Open Now · Till 10 PM" : "Opens Daily · 10 AM",
    };
  } catch {
    return { isOpen: true, label: "Open Daily · 10 AM – 10 PM" };
  }
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState<{ isOpen: boolean; label: string }>({
    isOpen: true,
    label: "Open Daily · 10 AM – 10 PM",
  });

  useEffect(() => {
    setStatus(getStudioOpenStatus());
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#lookbook", label: "Lookbook" },
    { href: "#services", label: "Services" },
    { href: "#craft", label: "The Craft" },
    { href: "#visit", label: "Visit KP" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "glass-ivory border-b hairline-border py-3 shadow-editorial-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl sm:text-[26px] tracking-[0.06em] font-semibold text-espresso">
            NAILHOLIC
          </span>
          <span className="text-[10px] uppercase tracking-[0.24em] text-umber mt-1">
            Koregaon Park · Pune
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-umber">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-espresso transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-champagne hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border hairline-border bg-alabaster/80 text-[11px] text-umber">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                status.isOpen ? "bg-emerald-600" : "bg-champagne"
              }`}
            />
            <span>{status.label}</span>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.16em] font-medium hover:bg-champagne-deep transition-colors shadow-editorial-sm"
          >
            Book Chair
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border hairline-border bg-alabaster text-espresso"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-ivory border-b hairline-border px-5 pb-6 pt-3 space-y-4">
          <div className="flex items-center gap-2 text-xs text-umber">
            <span
              className={`w-2 h-2 rounded-full ${
                status.isOpen ? "bg-emerald-600" : "bg-champagne"
              }`}
            />
            <span>{status.label}</span>
          </div>
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-xl text-espresso py-1 border-b hairline-border"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.18em] font-medium"
          >
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
}
