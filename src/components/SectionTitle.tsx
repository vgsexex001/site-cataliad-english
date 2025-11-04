import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  children: ReactNode;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export const SectionTitle = ({ children, subtitle, className, align = "center" }: SectionTitleProps) => {
  return (
    <div className={cn("mb-12", align === "center" && "text-center", className)}>
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 relative inline-block">
        {children}
        <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-neon rounded-full" />
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg md:text-xl mt-6 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
