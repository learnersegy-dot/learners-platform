"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/courses/course-card";
import { Course } from "@/types";
import { ArrowLeft } from "lucide-react";

const featuredCourses: Course[] = [
  {
    id: "1",
    title: "تطوير المواقع باستخدام Next.js",
    description: "تعلم بناء تطبيقات ويب حديثة باستخدام Next.js 15 و React 19 مع أفضل الممارسات.",
    short_description: "Next.js 15 من الصفر للاحتراف",
    price: 2999,
    type: "recorded",
    status: "available",
    image_url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    duration: "24 ساعة",
    level: "متوسط",
    instructor_name: "أحمد محمد",
    category: "تطوير الويب",
  },
  {
    id: "2",
    title: "التصميم الاحترافي باستخدام Figma",
    description: "تعلم أساسيات وتقنيات التصميم UI/UX باستخدام Figma وإنشاء تصاميم احترافية.",
    short_description: "UI/UX Design مع Figma",
    price: 1999,
    type: "recorded",
    status: "available",
    image_url: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=800&auto=format&fit=crop",
    duration: "18 ساعة",
    level: "مبتدئ",
    instructor_name: "سارة علي",
    category: "تصميم",
  },
  {
    id: "3",
    title: "تحليل البيانات باستخدام Python",
    description: "تعلم تحليل البيانات والتعلم الآلي باستخدام Python و Pandas و NumPy.",
    short_description: "Data Science مع Python",
    price: 3499,
    type: "live",
    status: "available",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    duration: "30 ساعة",
    level: "متقدم",
    instructor_name: "محمد خالد",
    category: "علوم البيانات",
  },
  {
    id: "4",
    title: "التسويق الرقمي الشامل",
    description: "تعلم استراتيجيات التسويق الرقمي وإدارة الحملات الإعلانية على وسائل التواصل.",
    short_description: "Digital Marketing Masterclass",
    price: 2499,
    type: "recorded",
    status: "available",
    image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
    duration: "20 ساعة",
    level: "مبتدئ",
    instructor_name: "نورا حسن",
    category: "تسويق رقمي",
  },
];

export function FeaturedCourses() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl font-bold mb-2">كورسات مميزة</h2>
            <p className="text-muted">ابدأ رحلتك التعليمية مع أفضل الكورسات</p>
          </div>
          <Link href="/courses" className="hidden md:block">
            <Button variant="secondary" className="gap-2">
              عرض الكل
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/courses">
            <Button variant="secondary" className="gap-2">
              عرض الكل
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}