"use client";

import type { PointerEvent, ReactNode } from "react";

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
}

// Adapted from ReactBits Tilted Card without motion/react.
export function TiltSurface({ children, className = "" }: TiltSurfaceProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${y * -5}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 5}deg`);
    event.currentTarget.style.setProperty("--tilt-glow-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--tilt-glow-y", `${(y + 0.5) * 100}%`);
  };

  const reset = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      className={`tilt-surface ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
    </article>
  );
}
