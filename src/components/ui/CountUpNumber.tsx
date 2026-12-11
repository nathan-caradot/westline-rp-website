"use client";

import { useEffect, useState } from "react";

interface CountUpNumberProps {
  value: number;
}

// Adapted from ReactBits Count Up with requestAnimationFrame instead of Framer Motion.
export function CountUpNumber({ value }: CountUpNumberProps) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    let frame = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => setDisplayed(value));
      return () => cancelAnimationFrame(frame);
    }

    const start = performance.now();
    const duration = 780;

    const update = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{displayed.toLocaleString("fr-FR")}</>;
}
