"use client";

import { AnimatePresence, motion } from "framer-motion";

type PreloaderProps = {
  show: boolean;
};

export function Preloader({ show }: PreloaderProps) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090e0a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeOut" } }}
        >
          <div className="relative">
            <motion.div
              className="h-24 w-24 rounded-full border border-[#d9be9d]/35"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-2 rounded-full border border-[#d9be9d]/70"
              animate={{ rotate: -360 }}
              transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.p
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sm tracking-[0.28em] text-[#f8f1e8]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              EVERPINE
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

