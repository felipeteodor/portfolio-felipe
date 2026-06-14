"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "muted" | "success" | "warning";
  size?: "sm" | "md";
  className?: string;
}

const variants = {
  primary: "bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20",
  secondary: "bg-[#007BFF]/10 text-[#007BFF] border border-[#007BFF]/20",
  accent: "bg-[#00FFB3]/10 text-[#00FFB3] border border-[#00FFB3]/20",
  muted: "bg-white/5 text-[#94A3B8] border border-white/10",
  success: "bg-green-500/10 text-green-400 border border-green-500/20",
  warning: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
};

const sizes = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-3 py-1",
};

export function Badge({
  children,
  variant = "muted",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono font-medium rounded-full",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
