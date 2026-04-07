"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function BookingCtaSection() {
  return (
    <section id="booking" className="relative py-24">
      <div className="container">
        <Reveal>
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-[#d6b48d]/30 bg-gradient-to-r from-[#1a261d] via-[#18251c] to-[#111a13] px-8 py-14 shadow-glow md:px-14"
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="absolute -left-16 top-0 h-64 w-64 rounded-full bg-[#d6b48d]/15 blur-3xl" />
            <div className="absolute -bottom-14 right-8 h-52 w-52 rounded-full bg-[#6c855f]/20 blur-3xl" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="inline-flex rounded-full border border-[#d6b48d]/40 bg-[#d6b48d]/12 px-4 py-1 text-xs uppercase tracking-[0.18em] text-[#e8d4ba]">
                  Direct Booking Benefits
                </p>
                <h3 className="mt-5 font-display text-4xl leading-tight text-[#f8f1e8] md:text-5xl">
                  Reserve your mountain escape with Everpine
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d2ddd2] md:text-lg">
                  Secure your preferred dates, receive the best direct rate, and unlock concierge support for local experiences before you arrive.
                </p>

                <div className="mt-6 flex flex-wrap gap-3 text-sm text-[#d8e0d8]">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2">
                    <CalendarDays className="h-4 w-4 text-[#d9be9d]" />
                    Check-in 3:00 PM
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2">
                    <ShieldCheck className="h-4 w-4 text-[#d9be9d]" />
                    Secure direct reservation
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button asChild size="lg" className="min-w-56">
                  <Link href="mailto:hello@everpinecabins.com?subject=Everpine%20Cabins%20Booking%20Inquiry">Book Your Stay</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="min-w-56">
                  <Link href="tel:+19705552481">Call +1 (970) 555-2481</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

