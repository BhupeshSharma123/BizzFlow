import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
export default async function DashboardLayout({children}:{children:React.ReactNode}){const session=await auth();if(!session) redirect("/sign-in");return <div className="min-h-screen bg-grid"><Sidebar/><div className="lg:pl-72"><Topbar/><main className="p-4 lg:p-8">{children}</main></div></div>}
