import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = { title: "BizFlow - Small Business SaaS Platform", description: "Customers, invoices, sales, expenses, inventory, employees and analytics in one beautiful dashboard." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} min-h-screen font-sans antialiased`}><ThemeProvider>{children}<Toaster richColors position="top-right" /></ThemeProvider></body></html>;
}
