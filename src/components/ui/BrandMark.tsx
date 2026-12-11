import Image from "next/image";

interface BrandMarkProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function BrandMark({ size = 48, className = "", priority = false }: BrandMarkProps) {
  return (
    <Image
      src="/images/logo-sans-fond.png"
      width={size}
      height={size}
      alt="Symbole officiel WESTLINE"
      className={`brand-mark ${className}`}
      priority={priority}
    />
  );
}
