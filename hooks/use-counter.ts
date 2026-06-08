"use client";
import { useEffect, useState } from "react";
export function useCounter(to: number, duration = 1200) { const [v, setV] = useState(0); useEffect(() => { let start: number | null = null; let frame = 0; const tick = (t:number) => { if (!start) start = t; const p = Math.min((t-start)/duration,1); setV(Math.round(to*(1-Math.pow(1-p,3)))); if (p<1) frame=requestAnimationFrame(tick); }; frame=requestAnimationFrame(tick); return()=>cancelAnimationFrame(frame); }, [to,duration]); return v; }
