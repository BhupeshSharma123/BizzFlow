"use client";
import { useCounter } from "@/hooks/use-counter";
export function AnimatedCounter({ value, suffix="" }: { value: number; suffix?: string }) { const v = useCounter(value); return <span>{v.toLocaleString()}{suffix}</span>; }
