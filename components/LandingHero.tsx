"use client";

import { motion } from "motion/react";
import Link from "next/link";
import TypewriterTitle from "./TypewriterTitle";

export default function LandingHero() {
  return (
    <section className="flex flex-col px-4 py-12">
      <motion.div
        className="max-w-[100rem]"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <TypewriterTitle text="Spell Platform | The Emotional Wellness Platform" />

        <motion.p
          className="uppercase font-semibold mb-4 tracking-widest text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Community Feedback Survey
        </motion.p>

        <motion.p
          className="mb-10 text-base leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          We are exploring the launch of a safe, verified, and platonic
          companionship platform in India — providing emotional support and
          genuine human connection. Your responses are completely anonymous
          and will help us build something trustworthy and useful. Please
          answer honestly; there are no right or wrong answers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
        >
          <Link
            href="/survey"
            className="inline-block bg-black text-white border border-black px-10 py-4 text-lg font-semibold uppercase tracking-wide hover:bg-white hover:text-black transition"
          >
            Start the Survey
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
