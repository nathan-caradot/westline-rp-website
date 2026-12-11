"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface ScrollRevealProps {
  children: string;
  className?: string;
}

// Adapted from ReactBits Scroll Reveal: the word treatment is retained while
// IntersectionObserver replaces GSAP to keep the static site's bundle lean.
export function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const words = useMemo(() => children.split(" "), [children]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={ref} className={`scroll-reveal ${visible ? "scroll-reveal--visible" : ""} ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} style={{ "--word-index": index } as React.CSSProperties}>
          {word}
          {index < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </h2>
  );
}
