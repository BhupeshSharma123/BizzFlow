"use client";
import { Button } from "@/components/ui/button";
export default function Error({ error, reset }: { error: Error; reset: () => void }) { return <main className="grid min-h-screen place-items-center p-6"><div className="max-w-md text-center"><h1 className="text-3xl font-bold">Something went wrong</h1><p className="mt-3 text-muted-foreground">{error.message}</p><Button className="mt-6" onClick={reset}>Try again</Button></div></main>; }
