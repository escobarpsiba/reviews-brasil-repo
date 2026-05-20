import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { forwardRef } from "react";

type Variant = "primary" | "cta" | "ghost" | "outline";

const styles: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",
  cta: "bg-cta text-cta-foreground hover:opacity-90",
  ghost: "text-primary hover:bg-muted",
  outline: "border border-primary/20 text-primary hover:bg-muted",
};

type Props = {
  variant?: Variant;
  to?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
};

export const CTAButton = forwardRef<HTMLAnchorElement, Props>(function CTAButton(
  { variant = "primary", to, href, children, className = "", arrow = false },
  ref,
) {
  const cls = `inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition ${styles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" />}
    </>
  );
  if (to) {
    return (
      <Link ref={ref} to={to} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href ?? "#"} className={cls}>
      {content}
    </a>
  );
});
