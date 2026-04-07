"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { activities } from "@/lib/site-data";

export function LocalActivitiesSection() {
  return (
    <section id="activities" className="relative py-24">
      <div className="container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Local Activities"
            title="Adventures and experiences around Aspen Ridge"
            description="Spend your days exploring alpine trails, lake shores, local culinary gems, and star-filled skies just moments from your cabin."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {activities.map((activity, index) => (
            <Reveal key={activity.title} delay={index * 0.07}>
              <motion.article
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0f1711]"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e1410] via-transparent to-transparent" />
                </div>
                <div className="space-y-3 p-6">
                  <h3 className="font-display text-2xl text-[#f8f1e8]">{activity.title}</h3>
                  <p className="text-sm leading-relaxed text-[#c7d0c8]">{activity.description}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

