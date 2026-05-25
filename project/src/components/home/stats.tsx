"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, label: "متعلم نشط", value: "12,000+" },
  { icon: BookOpen, label: "كورس متاح", value: "62" },
  { icon: Award, label: "محاضر خبير", value: "45" },
  { icon: TrendingUp, label: "نسبة الرضا", value: "98%" },
];

export function Stats() {
  return (
    <section className="py-12 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 text-primary mb-3">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}