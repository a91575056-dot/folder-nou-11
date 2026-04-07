"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24">
      <div className="container grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Everpine was born from a belief that nature should feel both wild and deeply comfortable"
              description="We started Everpine Cabins after years of traveling through mountain towns and noticing how difficult it was to find places that felt truly private, beautifully designed, and emotionally grounding at once."
            />

            <div className="mt-7 space-y-4 text-[#c8d0c8]">
              <p>
                Our cabins are intentionally set between forest edges and open sky, where mornings begin with soft light through pine branches and evenings settle around wood fire and still mountain air.
              </p>
              <p>
                Every space is curated with tactile materials, warm lighting, and premium comforts so couples can reconnect, families can slow down, and solo travelers can breathe a little deeper.
              </p>
              <p>
                What matters most to us is how you feel while you are here: calm, present, and held by the landscape.
              </p>
              <p className="pt-2 font-display text-2xl text-[#efe3d3]">- Eliana Hart, Founder</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <motion.div
            className="relative overflow-hidden rounded-[2.2rem] border border-white/15 shadow-glow"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="relative h-[540px]">
              <Image
                src="https://source.unsplash.com/1200x1600/?luxury,cabin,interior,forest,window"
                alt="Warm cabin interior with forest views"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-2xl border border-white/20 bg-black/35 px-5 py-4 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#ddc5a5]">Aspen Ridge, Colorado</p>
              <p className="mt-2 font-display text-2xl text-[#f8f1e8]">214 Pine Crest Road</p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

