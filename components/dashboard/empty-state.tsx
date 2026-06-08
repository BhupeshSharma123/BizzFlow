import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
export function EmptyState({icon:Icon,title,desc}:{icon:LucideIcon;title:string;desc:string}){return <Card className="grid place-items-center p-10 text-center"><Icon className="h-12 w-12 text-muted-foreground"/><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-2 max-w-md text-muted-foreground">{desc}</p></Card>}
