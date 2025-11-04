import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  pulse?: boolean;
}

export const GlowButton = ({ 
  children, 
  href, 
  onClick, 
  variant = "primary",
  className,
  pulse = false
}: GlowButtonProps) => {
  const baseClasses = cn(
    "inline-flex items-center justify-center px-6 py-3 rounded-lg font-display font-semibold transition-all duration-300 whitespace-nowrap",
    variant === "primary" && "bg-primary text-primary-foreground hover:shadow-[0_0_30px_rgba(0,255,178,0.4)] hover:scale-[1.02]",
    variant === "secondary" && "glassmorphism text-foreground border border-primary/30 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,255,178,0.2)]",
    pulse && "animate-pulse-glow",
    className
  );

  if (href?.startsWith("#")) {
    return (
      <a href={href} className={baseClasses}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link to={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
};
