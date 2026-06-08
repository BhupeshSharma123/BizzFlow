import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "secondary" | "ghost" | "outline" | "destructive"; size?: "sm" | "md" | "lg"; asChild?: boolean };
export function Button({ className, variant = "default", size = "md", ...props }: Props) {
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", {
    "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:bg-primary/90": variant === "default",
    "bg-secondary text-secondary-foreground hover:bg-secondary/80": variant === "secondary",
    "hover:bg-accent hover:text-accent-foreground": variant === "ghost",
    "border border-border bg-background/70 hover:bg-accent": variant === "outline",
    "bg-destructive text-white hover:bg-destructive/90": variant === "destructive",
    "h-9 px-3 text-sm": size === "sm", "h-11 px-5": size === "md", "h-13 px-7 text-base": size === "lg"
  }, className)} {...props} />;
}
