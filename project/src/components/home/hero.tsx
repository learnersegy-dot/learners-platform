"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-right"
          >
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              تعلم مهارات{" "}
              <span className="text-gradient">تمهك فعلياً</span>
            </h1>
            <p className="text-lg text-muted mb-8 max-w-lg leading-relaxed">
              طور خبرات عملية تفتح لك الفرص وتسرع رحلتك المهنية. تعلم من نخبة المحاضرين
              وتقدم بخطوات عملية.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/courses">
                <Button size="lg" className="gap-2">
                  استكشف الكورسات
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/courses">
                <Button variant="secondary" size="lg" className="gap-2">
                  <Play className="h-4 w-4" />
                  جرب كورس مجاني
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3 space-x-reverse">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="inline-block h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br from-primary to-accent"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold">أفضل الكورسات العملية</p>
                <p className="text-xs text-muted">دروس عملية ساعدتني في التطبيق فوراً</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/5 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl">🎓</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-surface border border-white/5 p-5">
                  <p className="text-xs text-muted mb-2">تعلم قائم على المهارات</p>
                  <p className="text-xs text-muted">مسارات تعلم خطوة بخطوة من الأساسيات للتطبيق العملي</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl bg-surface border border-white/5 p-5">
                  <p className="text-4xl font-bold mb-1">62</p>
                  <p className="text-xs text-muted">كورس بناءً على مشاريع واقعية</p>
                </div>
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 border border-white/5 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl">👨‍💻</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}