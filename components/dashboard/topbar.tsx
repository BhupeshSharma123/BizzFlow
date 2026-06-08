import Link from "next/link";
import { Bell, Search, Sparkles } from "lucide-react";
import { auth } from "@/auth";
import { logout } from "@/actions/auth-actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { initials } from "@/lib/utils";
export async function Topbar(){const session=await auth();return <header className="sticky top-0 z-30 border-b bg-background/75 backdrop-blur-xl"><div className="flex h-16 items-center gap-3 px-4 lg:px-8"><Link href="/dashboard" className="flex items-center gap-2 font-bold lg:hidden"><Sparkles className="h-5 w-5 text-primary"/>BizFlow</Link><div className="relative hidden flex-1 md:block"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/><Input className="max-w-lg pl-10" placeholder="Search customers, invoices, products..."/></div><div className="ml-auto flex items-center gap-2"><ThemeToggle/><Link href="/dashboard/notifications"><Button variant="ghost" size="sm"><Bell className="h-4 w-4"/></Button></Link><div className="hidden text-right text-sm sm:block"><p className="font-medium">{session?.user.name}</p><p className="text-xs text-muted-foreground">{session?.user.role}</p></div><div className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{initials(session?.user.name)}</div><form action={logout}><Button variant="outline" size="sm">Logout</Button></form></div></div></header>}
