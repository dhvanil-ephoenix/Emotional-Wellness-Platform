"use client"

import { useEffect } from "react"
import { motion, stagger, useAnimate } from "motion/react"

import Floating, { FloatingElement } from "@/components/ui/parallax-floating"

const images = [
  { url: "/images/parallax/p-1.jpg" },
  { url: "/images/parallax/p-2.jpg" },
  { url: "/images/parallax/p-3.jpg" },
  { url: "/images/parallax/p-4.jpg" },
  { url: "/images/parallax/p-5.jpg" },
  { url: "/images/parallax/p-6.jpg" },
  { url: "/images/parallax/p-7.jpg" },
  { url: "/images/parallax/p-8.jpg" },
  { url: "/images/parallax/p-9.jpg" },
]

export default function SurveySlideshowBg() {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    animate(
      "img",
      { opacity: [0, 1] },
      { duration: 0.5, delay: stagger(0.12) }
    )
  }, [])

  return (
    <div
      className="fixed inset-0 z-0 bg-background dark:bg-black"
      ref={scope}
    >
      <Floating sensitivity={-1} className="overflow-hidden">
        <FloatingElement depth={0.5} className="top-[10%] left-[8%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[0].url}
            className="w-20 h-20 md:w-28 md:h-28 object-cover"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[8%] left-[84%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[1].url}
            className="w-24 h-28 md:w-32 md:h-36 object-cover"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[72%] left-[7%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[2].url}
            className="w-28 h-36 md:w-36 md:h-48 object-cover"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[9%] right-[0%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[3].url}
            className="w-24 h-24 md:w-32 md:h-32 object-cover"
          />
        </FloatingElement>

        <FloatingElement depth={1.5} className="top-[79%] left-[28%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[4].url}
            className="w-28 h-36 md:w-36 md:h-44 object-cover"
          />
        </FloatingElement>
        <FloatingElement depth={3} className="top-[29%] right-[0%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[5].url}
            className="w-32 h-40 md:w-40 md:h-52 object-cover"
          />
        </FloatingElement>

        <FloatingElement depth={1} className="top-[92%] left-[74%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[6].url}
            className="w-24 h-24 md:w-32 md:h-32 object-cover"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[85%] right-[0%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={images[7].url}
            className="w-28 h-24 md:w-36 md:h-32 object-cover"
          />
        </FloatingElement>
      </Floating>

      <div className="absolute inset-0 bg-black/30 dark:bg-black/65 z-10" />
    </div>
  )
}
