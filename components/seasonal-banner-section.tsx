"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function SeasonalBannerSection() {
  return (
    <section className="relative py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-glow">
            <Image
              src="https://source.unsplash.com/1800x900/?autumn,mountain,cabin,forest"
              alt="Autumn mountain retreat"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d130f]/90 via-[#0f1812]/70 to-[#0f1812]/35" />

            <motion.div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6b48d]/20 blur-3xl"
              animate={{ y: [0, 25, 0], x: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#5f7a5e]/20 blur-3xl"
              animate={{ y: [0, -30, 0], x: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />

            <div className="relative z-10 max-w-3xl space-y-6 px-8 py-14 md:px-14 md:py-16">
              <p className="inline-flex rounded-full border border-[#d6b48d]/45 bg-[#d6b48d]/15 px-4 py-1 text-xs uppercase tracking-[0.18em] text-[#e7d2b8]">
                Limited Seasonal Offer
              </p>
              <h3 className="font-display text-4xl leading-tight text-[#f8f1e8] md:text-5xl">Autumn Escape Package</h3>
              <p className="max-w-2xl text-base leading-relaxed text-[#d4ddd3] md:text-lg">
                Stay 3 nights and enjoy a complimentary wine and firewood set, plus a late checkout to savor your final mountain morning.
              </p>
              <Button asChild size="lg">
                <Link href="#booking">Reserve The Package</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

