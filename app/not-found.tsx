import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound(){return <main className="grid min-h-screen place-items-center p-6"><div className="text-center"><p className="gradient-text font-semibold">404</p><h1 className="mt-3 text-4xl font-bold">Page not found</h1><p className="mt-3 text-muted-foreground">The workspace you are looking for does not exist.</p><Link href="/"><Button className="mt-6">Back home</Button></Link></div></main>}
