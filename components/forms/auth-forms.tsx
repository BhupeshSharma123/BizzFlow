"use client";
import Link from "next/link";
import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { login, register } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function Submit({ label }: { label: string }) { return <Button className="w-full" type="submit">{label}</Button>; }
export function SignInForm(){ const [state, action] = useActionState(login, null as any); return <Card className="w-full max-w-md"><CardHeader><CardTitle className="text-3xl">Welcome back</CardTitle><p className="text-sm text-muted-foreground">Use owner@bizflow.com / password123 for seeded demo.</p></CardHeader><CardContent><form action={action} className="space-y-4"><Input name="email" type="email" placeholder="Email" required/><Input name="password" type="password" placeholder="Password" required/>{state?.error && <p className="text-sm text-destructive">{state.error}</p>}<Submit label="Sign in"/></form><div className="mt-4 flex justify-between text-sm"><Link className="text-primary" href="/forgot-password">Forgot password?</Link><Link className="text-primary" href="/sign-up">Create account</Link></div></CardContent></Card> }
export function SignUpForm(){ const [state, action] = useActionState(register, null as any); return <Card className="w-full max-w-md"><CardHeader><CardTitle className="text-3xl">Start your workspace</CardTitle><p className="text-sm text-muted-foreground">Create your business operating system in seconds.</p></CardHeader><CardContent><form action={action} className="space-y-4"><Input name="name" placeholder="Your name" required/><Input name="businessName" placeholder="Business name" required/><Input name="email" type="email" placeholder="Work email" required/><Input name="password" type="password" placeholder="Password" required/>{state?.error && <p className="text-sm text-destructive">{state.error}</p>}<Submit label="Create account"/></form><p className="mt-4 text-sm text-muted-foreground">Already have an account? <Link className="text-primary" href="/sign-in">Sign in</Link></p></CardContent></Card> }
