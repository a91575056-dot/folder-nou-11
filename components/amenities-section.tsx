"use client";

import { motion } from "framer-motion";
import {
  Flame,
  Laptop,
  Mountain,
  PawPrint,
  Snowflake,
  Tv,
  UtensilsCrossed,
  Waves,
  Wifi,
  BedDouble
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { amenities } from "@/lib/site-data";

const amenityIcons = [
  Waves,
  Mountain,
  Flame,
  BedDouble,
  UtensilsCrossed,
  PawPrint,
  Tv,
  Wifi,
  Mountain,
  Snowflake
];

export function AmenitiesSection() {
  return (
    <section id="amenities" className="relative py-24">
      <div className="container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Amenities"
            title="Premium comforts made for mountain life"
            description="Designed for long baths, lazy breakfasts, remote mornings, and starlit evenings, our amenities pair practical luxury with a strong sense of place."
            align="center"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {amenities.map((amenity, index) => {
            const Icon = amenityIcons[index];
            return (
              <Reveal key={amenity} delay={index * 0.05}>
                <motion.div
                  className="group flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <span className="rounded-xl border border-[#d6b48d]/35 bg-[#d6b48d]/10 p-2 text-[#d9be9d] transition group-hover:border-[#d6b48d]/65 group-hover:bg-[#d6b48d]/20">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-sm text-[#d7dfd6]">{amenity}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

