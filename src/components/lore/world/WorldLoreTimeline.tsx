"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LORE_TIMELINE } from "@/content/lore/timeline";

export function WorldLoreTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const travel = Math.max(rect.height, 1);
      setProgress(Math.min(Math.max((window.innerHeight * 0.5 - rect.top) / travel, 0), 1));
    };

    const requestUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="world-timeline"
      style={{ "--timeline-progress": progress } as CSSProperties}
    >
      <span className="world-timeline__line" aria-hidden="true"><i /></span>
      {LORE_TIMELINE.map((item, index) => (
        <article key={item.id} className="world-timeline__step">
          <span className="world-timeline__number">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
