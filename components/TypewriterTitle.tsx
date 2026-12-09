"use client";

import { useState, useEffect, useRef } from "react";

export default function TypewriterTitle({ text, className }: { text: string; className?: string }) {
  const lines = text.split("|");
  const [progress, setProgress] = useState(0);
  const [progress2, setProgress2] = useState(0);
  const idx = useRef(0);

  useEffect(() => {
    idx.current = 0;
    setProgress(0);
    setProgress2(0);
    const interval = setInterval(() => {
      idx.current++;
      setProgress(idx.current);
      setProgress2(Math.max(0, idx.current - 6));
      if (idx.current > Math.max(lines[0].length, (lines[1]?.length ?? 0) + 6) + 6) {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <h2 className={`mb-4 leading-tight ${className ?? "text-subheading"}`}>
      <span className="block">{lines[0].slice(0, progress)}</span>
      <span className="block">{lines[1]?.slice(0, progress2)}</span>
    </h2>
  );
}
