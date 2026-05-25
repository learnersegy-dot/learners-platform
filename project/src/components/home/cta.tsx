"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 p-8 lg:p-16 text-center"
        >
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              هل أنت جاهز لتطوير مهاراتك؟
            </h2>
            <p className="text-muted max-w-2xl mx-auto mb-8">
              انضم لآلاف المتعلمين الذين يطورون مهاراتهم العملية كل يوم. ابدأ رحلتك التعليمية الآن مجاناً.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/courses">
                <Button size="lg" className="gap-2">
                  ابدأ التعلم الآن
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/become-lecturer">
                <Button variant="secondary" size="lg">
                  كن محاضراً
                </Button>
              </Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}