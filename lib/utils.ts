import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function currency(value: number, code = "USD") { return new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(value || 0); }
export function percent(value: number) { return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`; }
export function initials(name?: string | null) { return (name || "BF").split(" ").map(p => p[0]).join("").slice(0,2).toUpperCase(); }
export function slugify(s: string) { return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, ""); }
