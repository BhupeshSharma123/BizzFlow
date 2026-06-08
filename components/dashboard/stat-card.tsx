"use client";
import { motion } from "framer-motion";
import { Award, Boxes, CreditCard, Crown, DollarSign, Receipt, TrendingUp, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const icons = { CreditCard, Users, Boxes, Receipt, TrendingUp, DollarSign, Award, Crown };
export type StatIcon = keyof typeof icons;

export function StatCard({ title, value, delta, icon }: { title: string; value: string; delta: string; icon: StatIcon }) {
  const Icon = icons[icon];
  return (
    <motion.div whileHover={{ y: -4, scale: 1.01 }}>
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-500">{delta}</span>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{title}</p>
        <p className="mt-1 text-3xl font-black">{value}</p>
      </Card>
    </motion.div>
  );
}
