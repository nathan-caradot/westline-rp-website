"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { DARWIN_FITCHER } from "@/content/lore/darwin-fitcher";

export function LoreProgress() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>(DARWIN_FITCHER.navigation[0].id);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const story = document.querySelector<HTMLElement>(".lore-story");
      if (!story) return;

      const rect = story.getBoundingClientRect();
      const available = Math.max(story.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(Math.max(-rect.top / available, 0), 1));
      setEntered(rect.top <= window.innerHeight * 0.58 && rect.bottom > window.innerHeight * 0.2);

      let current: string = DARWIN_FITCHER.navigation[0].id;
      for (const item of DARWIN_FITCHER.navigation) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.46) current = item.id;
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
      className={`lore-progress ${entered ? "lore-progress--visible" : ""}`}
      aria-label="Progression dans le dossier"
      style={{ "--lore-progress": progress } as CSSProperties}
    >
      <span className="lore-progress__track" aria-hidden="true"><i /></span>
      <nav>
        {DARWIN_FITCHER.navigation.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : ""}>
            <span>{item.index}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
