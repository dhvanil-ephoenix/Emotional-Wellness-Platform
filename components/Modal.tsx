"use client";

import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <motion.div
        className="bg-white text-black dark:bg-black dark:text-white border border-border dark:border-white/30 p-8 max-w-sm w-full mx-4 shadow-xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        {children}
        <button
          onClick={onClose}
          className="mt-6 w-full bg-foreground text-background dark:bg-white dark:text-black py-2 text-sm font-semibold uppercase tracking-widest hover:opacity-80 transition"
        >
          Okay
        </button>
      </motion.div>
    </div>
  );
}
