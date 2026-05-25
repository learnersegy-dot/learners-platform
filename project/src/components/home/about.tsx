"use client";

import { motion } from "framer-motion";
import { CheckCircle, BookOpen, Users, Award } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "محتوى عملي",
    description: "كل كورس مصمم حول مشاريع واقعية تطبقها أثناء التعلم",
  },
  {
    icon: Users,
    title: "دعم مباشر",
    description: "تواصل مباشر مع المحاضرين ومجتمع المتعلمين للمساعدة",
  },
  {
    icon: Award,
    title: "شهادات معتمدة",
    description: "احصل على شهادة إتمام معتمدة بعد كل كورس تنجزه",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/5 flex items-center justify-center">
                <span className="text-9xl">🚀</span>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-surface border border-white/10 rounded-2xl p-4 shadow-xl">
                <p className="text-sm font-bold">+5000</p>
                <p className="text-xs text-muted">متعلم سعيد</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 text-right"
          >
            <h2 className="text-3xl font-bold mb-4">لماذا Learners؟</h2>
            <p className="text-muted mb-8 leading-relaxed">
              نؤمن بأن التعلم الفعّال يأتي من التطبيق العملي. لهذا السبب كل كورس في منصتنا
              مصمم ليأخذك من المفاهيم النظرية إلى المشاريع الواقعية التي يمكنك إضافتها لمحفظتك.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}