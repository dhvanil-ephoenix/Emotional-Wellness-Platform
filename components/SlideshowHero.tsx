"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";

const slides = [
  { img: "/images/slides/new-slide-1.1.webp", text: ["Your Voice", "Matters"] },
  { img: "/images/slides/new-slide-2.1.webp", text: ["Spell", "Platform"] },
  { img: "/images/slides/new-slide-3.1.webp", text: ["100% Anonymous", "Safe Space"] },
  { img: "/images/slides/new-slide-4.1.webp", text: ["Shape The", "Platform"] },
  { img: "/images/slides/new-slide-5.1.webp", text: ["Genuine Human", "Connection"] },
];

export default function SlideshowHero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: `url(${slide.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 md:px-16 max-w-[100rem] mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          {slides[current].text.map((t, j) => (
            <span
              key={j}
              className="text-white font-bold uppercase leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 8vw, 6rem)",
                letterSpacing: "-0.02em",
              }}
            >
              {t}
            </span>
          ))}

          <motion.div
            className="mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/survey"
              className="inline-block bg-white/80 text-black dark:bg-black/40 dark:text-white border border-black/30 dark:border-white/30 px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
            >
              Take the Survey
            </Link>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 transition-all duration-300 ${
              i === current ? "w-10 bg-white" : "w-4 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
