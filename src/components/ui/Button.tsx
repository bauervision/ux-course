// components/ui/Button.tsx
"use client";
import React from "react";
import { cn } from "@/lib/cn";

type ButtonBaseProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  className?: string;
  children?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  children,
  ...rest
}: ButtonBaseProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-400",
    secondary:
      "border border-black/10 dark:border-white/15 hover:bg-white/60 dark:hover:bg-white/10",
    ghost: "hover:bg-black/5 dark:hover:bg-white/10",
  } as const;
  const sizes = {
    sm: "text-sm px-3 py-2",
    md: "text-sm px-4 py-2.5",
    lg: "text-base px-5 py-3",
  } as const;

  const classes = cn(base, variants[variant], sizes[size], className);

  // If asChild, clone the only child and merge classes/props (without leaking `asChild`)
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      className: cn(classes, (children as any).props?.className),
      ...rest,
    });
  }

  // Default: render a native <button>
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
