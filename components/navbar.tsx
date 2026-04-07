"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Trees, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type NavbarProps = {
  activeSection: string;
  scrolled: boolean;
};

export function Navbar({ activeSection, scrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-white/10 bg-[#0b130d]/80 backdrop-blur-2xl" : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="#home" className="group inline-flex items-center gap-3" aria-label="Everpine Cabins home">
          <span className="rounded-full border border-white/20 bg-white/10 p-2 text-[#d9be9d] backdrop-blur-lg transition group-hover:border-[#d9be9d]/60 group-hover:bg-[#d9be9d]/10">
            <Trees className="h-4 w-4" />
          </span>
          <span className="font-display text-xl tracking-wide text-[#f8f1e8]">Everpine Cabins</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={`#${link.href}`}
              className={cn(
                "text-sm tracking-wide text-[#d1d8cf] transition hover:text-[#f8f1e8]",
                activeSection === link.href && "text-[#d9be9d]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild>
            <Link href="#booking">Book Your Stay</Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#f8f1e8] backdrop-blur-lg transition hover:border-[#d9be9d]/60 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="border-t border-white/10 bg-[#0b130d]/95 px-6 pb-8 pt-5 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={`#${link.href}`}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-sm text-[#d1d8cf] transition hover:bg-white/5",
                    activeSection === link.href && "bg-white/5 text-[#d9be9d]"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Button asChild className="mt-5 w-full">
              <Link href="#booking" onClick={() => setMobileOpen(false)}>
                Book Your Stay
              </Link>
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

