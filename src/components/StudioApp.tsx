"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import LookbookSection from "@/components/LookbookSection";
import ServicesSection from "@/components/ServicesSection";
import CraftAndReviews from "@/components/CraftAndReviews";
import VisitSection from "@/components/VisitSection";
import Footer from "@/components/Footer";
import BookingDrawer, { BookingPrefill } from "@/components/BookingDrawer";
import { LookbookItem, ServiceItem } from "@/data/studio";

export default function StudioApp() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);

  const openBlankBooking = () => {
    setPrefill(null);
    setDrawerOpen(true);
  };

  const handleBookLook = (look: LookbookItem) => {
    setPrefill({
      lookTitle: look.title,
      shape: look.shape,
    });
    setDrawerOpen(true);
  };

  const handleSelectService = (service: ServiceItem) => {
    setPrefill({
      serviceName: service.name,
    });
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-espresso">
      <Navbar onOpenBooking={openBlankBooking} />

      <main className="flex-1">
        <Hero onOpenBooking={openBlankBooking} />
        <MarqueeStrip />
        <LookbookSection onBookLook={handleBookLook} />
        <ServicesSection onSelectService={handleSelectService} />
        <CraftAndReviews />
        <VisitSection onOpenBooking={openBlankBooking} />
      </main>

      <Footer />

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        prefill={prefill}
      />
    </div>
  );
}
