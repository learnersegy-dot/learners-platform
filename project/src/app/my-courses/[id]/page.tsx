"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Course, Lesson } from "@/types";
import { toast } from "sonner";
import { PlayCircle, CheckCircle, ArrowLeft, Lock, Loader2 } from "lucide-react";

const mockLessons: Lesson[] = [
  { id: "l1", course_id: "any", title: "المقدمة وتهيئة البيئة", duration: "15 دقيقة", order_index: 0, video_url: "" },
  { id: "l2", course_id: "any", title: "أساسيات المفاهيم", duration: "25 دقيقة", order_index: 1, video_url: "" },
  { id: "l3", course_id: "any", title: "التطبيق العملي الأول", duration: "35 دقيقة", order_index: 2, video_url: "" },
  { id: "l4", course_id: "any", title: "المشروع النهائي", duration: "45 دقيقة", order_index: 3, video_url: "" },
];

export default function CoursePlayerPage() {
  const params = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>(mockLessons);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (!user || !params.id) return;

    const fetchData = async () => {
      const { data: enrollment } = await supabase
        .from("enrollments")
        .select("*")
        .eq("user_id", user.id)
        .eq("course_id", params.id)
        .eq("status", "active")
        .maybeSingle();

      if (!enrollment) {
        setHasAccess(false);
        setLoading(false);
        return;
      }

      setHasAccess(true);
      const { data: c } = await supabase.from("courses").select("*").eq("id", params.id).single();
      if (c) setCourse(c);

      const { data: l } = await supabase.from("lessons").select("*").eq("course_id", params.id).order("order_index");
      if (l && l.length > 0) {
        setLessons(l);
        setActiveLesson(l[0]);
      } else {
        setLessons(mockLessons.map((m) => ({ ...m, course_id: params.id as string })));
        setActiveLesson(mockLessons[0]);
      }

      setLoading(false);
    };

    fetchData();
  }, [user, params.id]);

  if (loading) {
    return (
      <div className="pt-32 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="pt-32 pb-16 text-center">
        <Lock className="h-12 w-12 mx-auto text-muted mb-4" />
        <h2 className="text-xl font-bold mb-2">لا يوجد وصول</h2>
        <p className="text-muted mb-4">يجب شراء هذا الكورس أولاً للوصول لهذه الصفحة</p>
        <Link href={`/courses/${params.id}`}>
          <Button className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            عرض الكورس
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-4">
            <Link href="/my-courses">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                العودة لكورساتي
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="aspect-video rounded-2xl bg-black border border-white/10 flex items-center justify-center relative overflow-hidden">
                {activeLesson ? (
                  <div className="text-center">
                    <PlayCircle className="h-16 w-16 text-primary mx-auto mb-3" />
                    <p className="text-lg font-bold">{activeLesson.title}</p>
                    <p className="text-sm text-muted">{activeLesson.duration}</p>
                    <p className="text-xs text-muted mt-4 max-w-md">
                      (سيتم عرض الفيديو هنا بمجبع رفع المحتوى على Supabase Storage)
                    </p>
                  </div>
                ) : (
                  <p className="text-muted">اختر درساً للبدء</p>
                )}
              </div>

              <div>
                <h1 className="text-2xl font-bold">{course?.title}</h1>
                <p className="text-muted mt-1">{course?.description}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-lg">محتوى الكورس</h3>
              {lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                  className={`w-full text-right flex items-center gap-3 p-4 rounded-xl border transition-all ${
                    activeLesson?.id === lesson.id
                      ? "border-primary/50 bg-primary/10"
                      : "border-white/5 bg-surface hover:border-white/10"
                  }`}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium text-sm truncate ${activeLesson?.id === lesson.id ? "text-white" : ""}`}>
                      {lesson.title}
                    </p>
                    <p className="text-xs text-muted">{lesson.duration}</p>
                  </div>
                  {activeLesson?.id === lesson.id ? (
                    <PlayCircle className="h-4 w-4 text-primary shrink-0" />
                  ) : (
                    <CheckCircle className="h-4 w-4 text-muted shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}