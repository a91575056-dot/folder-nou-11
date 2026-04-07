"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  KeyRound,
  Laptop,
  Mountain,
  Sparkles,
  Trees
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/lib/site-data";

const icons = [Mountain, Sparkles, Trees, Laptop, KeyRound, CheckCircle2];

export function ExperiencesSection() {
  return (
    <section id="experiences" className="relative py-24">
      <div className="container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Why Everpine"
            title="Designed for stillness, comfort, and elevated mountain living"
            description="From panoramic views to seamless arrivals, every touchpoint is crafted to help you slow down, reconnect, and feel completely taken care of."
            align="center"
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {experiences.map((item, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <motion.article
                  className="group rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-luxe backdrop-blur-xl"
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div className="mb-5 inline-flex rounded-2xl border border-[#d6b48d]/35 bg-[#d6b48d]/10 p-3 text-[#d9be9d] transition group-hover:border-[#d6b48d]/70 group-hover:bg-[#d6b48d]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl text-[#f8f1e8]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c8d0c8]">{item.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

