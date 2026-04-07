"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, ChevronDown } from "lucide-react";

import { AnimatedCounter } from "@/components/animated-counter";
import { Button } from "@/components/ui/button";
import { heroStats } from "@/lib/site-data";

export function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 90]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.08]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <Image
          src="https://source.unsplash.com/2200x1400/?luxury,mountain,cabin,forest,sunset"
          alt="Luxury mountain cabin surrounded by evergreen forest"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-[#0b130d]/65 to-[#090e0a]" />
      <div className="absolute inset-0 bg-soft-radial" />

      <div className="container relative flex min-h-screen flex-col justify-center pb-28 pt-40">
        <motion.p
          className="mb-6 inline-flex max-w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#efe4d7] backdrop-blur-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          <Award className="h-4 w-4 text-[#d9be9d]" />
          Curated Mountain Retreat Collection
        </motion.p>

        <motion.h1
          className="max-w-5xl font-display text-4xl leading-[1.1] text-[#f8f1e8] sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          Luxury Cabin Retreats in the Heart of the Mountains
        </motion.h1>

        <motion.p
          className="mt-7 max-w-2xl text-base leading-relaxed text-[#d7ddd6] sm:text-lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Tucked in Aspen Ridge, Colorado, Everpine Cabins blends refined interiors, private spa rituals, and the quiet beauty of evergreen wilderness for romantic escapes and unforgettable family stays.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
        >
          <Button asChild size="lg">
            <Link href="#booking">Book Your Stay</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#cabins">Explore Cabins</Link>
          </Button>
        </motion.div>

        <motion.div
          className="mt-16 grid max-w-4xl gap-3 sm:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          {heroStats.map((item, index) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl shadow-luxe"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="font-display text-3xl text-[#f8f1e8]">
                <AnimatedCounter
                  value={item.value}
                  suffix={item.suffix}
                  decimals={Number.isInteger(item.value) ? 0 : 1}
                />
              </p>
              <p className="mt-2 text-sm text-[#d1d8cf]">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.a
          href="#cabins"
          className="inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d5ddd4]"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
          aria-label="Scroll to cabins section"
        >
          Scroll
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}

