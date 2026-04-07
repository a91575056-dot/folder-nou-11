"use client";

import { Star } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <section className="relative py-24">
      <div className="container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Guest Stories"
            title="What guests remember most"
            description="Real experiences from travelers who came for mountain air and left feeling restored."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 3800, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 }
            }}
            className="pb-14"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name} className="h-auto">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-luxe backdrop-blur-xl">
                  <div className="mb-4 flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={`${item.name}-star-${i}`} className="h-4 w-4 fill-[#d9be9d] text-[#d9be9d]" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#d6ddd6]">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-display text-xl text-[#f8f1e8]">{item.name}</p>
                    <p className="text-sm text-[#b8c4ba]">{item.location}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}

