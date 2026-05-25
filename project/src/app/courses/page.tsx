"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CourseCard } from "@/components/courses/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Course } from "@/types";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

const allCourses: Course[] = [
  {
    id: "1",
    title: "تطوير المواقع باستخدام Next.js",
    description: "تعلم بناء تطبيقات ويب حديثة باستخدام Next.js 15 و React 19.",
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
    description: "تعلم أساسيات وتقنيات التصميم UI/UX.",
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
    description: "تعلم تحليل البيانات والتعلم الآلي.",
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
    description: "تعلم استراتيجيات التسويق الرقمي.",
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
  {
    id: "5",
    title: "إدارة الأعمال للمبتدئين",
    description: "تعلم أساسيات إدارة الأعمال والريادة.",
    short_description: "Business Essentials",
    price: 1799,
    type: "recorded",
    status: "available",
    image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop",
    duration: "15 ساعة",
    level: "مبتدئ",
    instructor_name: "عمر سامي",
    category: "إدارة الأعمال",
  },
  {
    id: "6",
    title: "اللغة الإنجليزية للأعمال",
    description: "تعلم الإنجليزية المطلوبة في بيئة العمل.",
    short_description: "Business English",
    price: 1499,
    type: "live",
    status: "available",
    image_url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop",
    duration: "22 ساعة",
    level: "متوسط",
    instructor_name: "لينا أحمد",
    category: "لغات",
  },
];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filtered, setFiltered] = useState(allCourses);

  useEffect(() => {
    let result = allCourses;
    if (search.trim()) {
      result = result.filter(
        (c) =>
          c.title.includes(search) ||
          c.description.includes(search) ||
          c.category?.includes(search)
      );
    }
    if (selectedCategory) {
      result = result.filter((c) => c.category === selectedCategory);
    }
    setFiltered(result);
  }, [search, selectedCategory]);

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold mb-2">استكشف الكورسات</h1>
          <p className="text-muted">اختر من بين مجموعة متنوعة من الكورسات العملية</p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <Input
              placeholder="ابحث عن كورس..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-10"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {selectedCategory && (
              <Badge
                variant="secondary"
                className="gap-1 cursor-pointer"
                onClick={() => setSelectedCategory(null)}
              >
                {selectedCategory}
                <X className="h-3 w-3" />
              </Badge>
            )}
            <SlidersHorizontal className="h-4 w-4 text-muted" />
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={selectedCategory === cat ? "default" : "secondary"}
                onClick={() =>
                  setSelectedCategory(selectedCategory === cat ? null : cat)
                }
                className="text-xs"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted">لا توجد كورسات مطابقة لبحثك</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}