"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { LORE_NAVIGATION } from "@/content/lore/overview";

export function WorldLoreProgress() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>(LORE_NAVIGATION[0].id);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const root = document.querySelector<HTMLElement>(".world-lore");
      if (!root) return;

      const rect = root.getBoundingClientRect();
      const available = Math.max(root.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(Math.max(-rect.top / available, 0), 1));

      let current: string = LORE_NAVIGATION[0].id;
      for (const item of LORE_NAVIGATION) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.5) current = item.id;
      }
      setActive(current);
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
    <aside
      className="world-lore-progress"
      aria-label="Progression dans le Lore"
      style={{ "--world-progress": progress } as CSSProperties}
    >
      <span className="world-lore-progress__bar" aria-hidden="true"><i /></span>
      <nav>
        {LORE_NAVIGATION.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : ""}>
            <span>{item.index}</span>{item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
