import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface LoreSectionProps {
  children: ReactNode;
  className?: string;
  eyebrow: string;
  id: string;
  index: string;
  title: string;
}

export function LoreSection({ children, className = "", eyebrow, id, index, title }: LoreSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`lore-chapter ${className}`} aria-labelledby={titleId}>
      <Container>
        <Reveal className="lore-chapter__header">
          <p className="lore-chapter__index">{index}</p>
          <div>
            <p className="section-index">{eyebrow}</p>
            <h2 id={titleId}>{title}</h2>
          </div>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
