"use client";

import { motion } from "motion/react";

const stats = [
  { number: "01", title: "Anonymous", desc: "No emails, no names, no tracking. Just your honest thoughts." },
  { number: "02", title: "5 Minutes", desc: "Quick, simple, and built for your busy Gen-Z lifestyle." },
  { number: "03", title: "Real Impact", desc: "Your feedback directly shapes how this platform is built." },
];

export default function FeatureCards() {
  return (
    <section className="w-full">
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <motion.img
          src="/images/community.jpg"
          alt="Community"
          className="w-full h-full object-cover grayscale"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
        <div className="absolute inset-0 bg-black/50 flex items-center">
          <div className="max-w-[100rem] mx-auto px-4 w-full">
            <motion.p
              className="text-white text-sm uppercase tracking-[0.3em] mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Why Participate?
            </motion.p>
            <motion.h2
              className="text-white text-4xl md:text-6xl font-bold uppercase max-w-[40rem] leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              Your Voice Shapes the Future
            </motion.h2>
          </div>
        </div>
      </div>

      <div className="max-w-[100rem] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="border-t border-black pt-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <span className="text-4xl font-bold text-black/10 block mb-3">{s.number}</span>
              <h3 className="text-lg font-bold uppercase mb-2">{s.title}</h3>
              <p className="text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
