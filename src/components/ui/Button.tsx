import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "text";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `button button--${variant} ${className}`;
  const externalProps = external && href !== "#" ? { target: "_blank", rel: "noopener noreferrer" } : {};

  if (external) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} {...externalProps}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
