"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

// Adapted from ReactBits Spotlight Card without state updates on pointer move.
export function SpotlightSurface({ children, className = "", style }: SpotlightSurfaceProps) {
  const updateSpotlight = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  };

  return (
    <article className={`spotlight-surface ${className}`} style={style} onPointerMove={updateSpotlight}>
      {children}
    </article>
  );
}
