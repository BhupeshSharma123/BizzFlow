import { cn } from "@/lib/utils";
export function Badge({ className, variant="default", ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default"|"secondary"|"success"|"warning"|"outline" }) {
 return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", {"bg-primary/10 text-primary": variant==="default", "bg-secondary text-secondary-foreground": variant==="secondary", "bg-emerald-500/10 text-emerald-500": variant==="success", "bg-amber-500/10 text-amber-500": variant==="warning", "border border-border": variant==="outline"}, className)} {...props}/>;
}
