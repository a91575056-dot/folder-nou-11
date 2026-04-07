"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, BedDouble, Flame, Users, Wifi } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { featuredCabins } from "@/lib/site-data";

export function FeaturedCabinsSection() {
  return (
    <section id="cabins" className="relative py-24">
      <div className="container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Cabins"
            title="Private mountain residences designed for meaningful escapes"
            description="Each Everpine cabin blends contemporary alpine design, handcrafted textures, and resort-level comforts for weekends that feel both restorative and extraordinary."
          />
        </Reveal>

        <div className="grid gap-7 lg:grid-cols-3">
          {featuredCabins.map((cabin, index) => (
            <Reveal key={cabin.name} delay={index * 0.1}>
              <motion.article
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111a13]/70 shadow-luxe backdrop-blur-sm"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={cabin.image}
                    alt={cabin.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1410] via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-4 rounded-full border border-[#d6b48d]/50 bg-[#0d140e]/80 px-4 py-1 text-xs font-medium tracking-wide text-[#eadcc9]">
                    From {cabin.price}/{cabin.per}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl text-[#f8f1e8]">{cabin.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c7d0c8]">{cabin.description}</p>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-xs text-[#d0d8cf]">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2">
                      <Users className="h-3.5 w-3.5 text-[#d9be9d]" />
                      {cabin.guests} Guests
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2">
                      <BedDouble className="h-3.5 w-3.5 text-[#d9be9d]" />
                      {cabin.bedrooms} Beds
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2">
                      <Bath className="h-3.5 w-3.5 text-[#d9be9d]" />
                      {cabin.baths} Baths
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#e9dece]">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <Wifi className="h-3.5 w-3.5 text-[#d9be9d]" />
                      {cabin.amenities[2]}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <Flame className="h-3.5 w-3.5 text-[#d9be9d]" />
                      {cabin.amenities[1]}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <Bath className="h-3.5 w-3.5 text-[#d9be9d]" />
                      {cabin.amenities[0]}
                    </span>
                  </div>

                  <Button asChild variant="outline" className="mt-6 w-full">
                    <Link href="#booking">View Details</Link>
                  </Button>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

