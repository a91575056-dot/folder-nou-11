"use client";

import Link from "next/link";
import { AtSign, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

export function FooterSection() {
  return (
    <footer id="contact" className="relative border-t border-white/10 bg-[#0a100c] py-16">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div className="space-y-6">
            <div>
              <p className="font-display text-3xl text-[#f8f1e8]">Everpine Cabins</p>
              <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[#ccb08d]">Aspen Ridge, Colorado</p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#c7d0c8]">
              Luxury mountain stays crafted for romance, family moments, and restorative quiet in the heart of the Rockies.
            </p>

            <div className="space-y-2 text-sm text-[#d3dbd3]">
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#d9be9d]" />
                214 Pine Crest Road, Aspen Ridge, CO 81611
              </p>
              <p className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#d9be9d]" />
                <Link href="tel:+19705552481" className="transition hover:text-[#f8f1e8]">
                  +1 (970) 555-2481
                </Link>
              </p>
              <p className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#d9be9d]" />
                <Link href="mailto:hello@everpinecabins.com" className="transition hover:text-[#f8f1e8]">
                  hello@everpinecabins.com
                </Link>
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="font-display text-2xl text-[#f8f1e8]">Quick Links</h4>
            <ul className="space-y-3 text-sm text-[#cad4ca]">
              <li>
                <Link href="#cabins" className="transition hover:text-[#f8f1e8]">
                  Explore Cabins
                </Link>
              </li>
              <li>
                <Link href="#amenities" className="transition hover:text-[#f8f1e8]">
                  Amenities
                </Link>
              </li>
              <li>
                <Link href="#activities" className="transition hover:text-[#f8f1e8]">
                  Local Activities
                </Link>
              </li>
              <li>
                <Link href="#faq" className="transition hover:text-[#f8f1e8]">
                  Booking FAQ
                </Link>
              </li>
              <li>
                <Link href="#booking" className="transition hover:text-[#f8f1e8]">
                  Reserve Directly
                </Link>
              </li>
            </ul>

            <Link
              href="https://instagram.com/everpinecabins"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-sm text-[#d9be9d] transition hover:border-[#d9be9d]/50"
            >
              <AtSign className="h-4 w-4" />
              @everpinecabins
            </Link>
          </div>

          <div className="space-y-5">
            <h4 className="font-display text-2xl text-[#f8f1e8]">Stay In The Loop</h4>
            <p className="text-sm text-[#c7d0c8]">
              Receive seasonal offers, cabin availability updates, and curated Aspen Ridge recommendations.
            </p>

            <form className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                className="h-11 rounded-full border border-white/20 bg-white/[0.04] px-5 text-sm text-[#f8f1e8] placeholder:text-[#9bac9d] focus:border-[#d9be9d]/70 focus:outline-none"
              />
              <Button type="submit" className="h-11">
                Join Newsletter
              </Button>
            </form>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#d9be9d]">Location</p>
              <p className="mt-2 text-sm text-[#d3dbd3]">Minutes from Aspen Ridge trails and ski access corridors.</p>
              <div className="mt-4 h-24 rounded-2xl border border-white/10 bg-[linear-gradient(135deg,#26372b,#162117)]" />
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-xs tracking-wide text-[#9bac9d]">
          <p>(c) {new Date().getFullYear()} Everpine Cabins. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}