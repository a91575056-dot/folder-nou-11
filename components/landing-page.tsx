"use client";

import { useEffect, useState } from "react";

import { AboutSection } from "@/components/about-section";
import { AmenitiesSection } from "@/components/amenities-section";
import { BookingCtaSection } from "@/components/booking-cta-section";
import { ExperiencesSection } from "@/components/experiences-section";
import { FaqSection } from "@/components/faq-section";
import { FeaturedCabinsSection } from "@/components/featured-cabins-section";
import { FooterSection } from "@/components/footer-section";
import { GallerySection } from "@/components/gallery-section";
import { HeroSection } from "@/components/hero-section";
import { LocalActivitiesSection } from "@/components/local-activities-section";
import { Navbar } from "@/components/navbar";
import { Preloader } from "@/components/preloader";
import { SeasonalBannerSection } from "@/components/seasonal-banner-section";
import { TestimonialsSection } from "@/components/testimonials-section";

const observedSections = [
  "cabins",
  "experiences",
  "gallery",
  "about",
  "amenities",
  "activities",
  "faq",
  "contact"
] as const;

export function LandingPage() {
  const [activeSection, setActiveSection] = useState("cabins");
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.3, 0.55]
      }
    );

    observedSections.forEach((sectionId) => {
      const node = document.getElementById(sectionId);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Preloader show={loading} />
      <div className="relative overflow-x-clip">
        <div className="pointer-events-none absolute left-[-10%] top-[13%] z-0 h-[28rem] w-[28rem] rounded-full bg-[#6f8a62]/20 blur-[130px]" />
        <div className="pointer-events-none absolute right-[-8%] top-[40%] z-0 h-[24rem] w-[24rem] rounded-full bg-[#d6b48d]/15 blur-[120px]" />

        <Navbar activeSection={activeSection} scrolled={scrolled} />

        <main className="relative z-10">
          <HeroSection />
          <FeaturedCabinsSection />
          <ExperiencesSection />
          <GallerySection />
          <AboutSection />
          <AmenitiesSection />
          <SeasonalBannerSection />
          <TestimonialsSection />
          <LocalActivitiesSection />
          <FaqSection />
          <BookingCtaSection />
        </main>

        <FooterSection />
      </div>
    </>
  );
}

