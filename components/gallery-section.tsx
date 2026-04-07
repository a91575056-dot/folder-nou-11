"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { galleryImages } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
    };

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);

  return (
    <section id="gallery" className="relative py-24">
      <div className="container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="A cinematic glimpse into life at Everpine"
            description="From quiet mornings by the fire to snow-dusted evenings in the hot tub, every frame reflects the calm luxury of Aspen Ridge."
          />
        </Reveal>

        <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <Reveal key={image.alt} delay={index * 0.06}>
              <button
                type="button"
                className={cn(
                  "group relative h-full w-full overflow-hidden rounded-3xl border border-white/10",
                  index === 0 && "sm:row-span-2",
                  index === 4 && "lg:col-span-2"
                )}
                onClick={() => setActiveIndex(index)}
                aria-label={`Open image: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="absolute bottom-4 left-4 translate-y-2 text-sm text-[#f8f1e8] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  View moment
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className="relative h-[75vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/20"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                fill
                className="object-cover"
              />
              <button
                type="button"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition hover:bg-black/65"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

