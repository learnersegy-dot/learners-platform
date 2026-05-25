"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Enrollment } from "@/types";
import { formatPrice } from "@/lib/utils";
import { PlayCircle, ArrowLeft, BookOpen } from "lucide-react";

export default function MyCoursesPage() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    supabase
      .from("enrollments")
      .select("*, course:courses(*)")
      .eq("user_id", user.id)
      .eq("status", "active")
      .then(({ data, error }) => {
        if (!error && data) setEnrollments(data as Enrollment[]);
        setLoading(false);
      });
  }, [user]);

  if (!user) {
    return (
      <div className="pt-32 pb-16 text-center">
        <h2 className="text-xl font-bold mb-2">يرجى تسجيل الدخول</h2>
        <Link href="/auth/login">
          <Button className="mt-4">تسجيل الدخول</Button>
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="pt-32 text-center">
        <p className="text-muted">جاري التحميل...</p>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">كورساتي</h1>
          <p className="text-muted mb-8">الكورسات المفعلة والجاهزة للمشاهدة</p>

          {enrollments.length === 0 ? (
            <Card className="border-white/10">
              <CardContent className="p-8 text-center">
                <BookOpen className="h-10 w-10 mx-auto text-muted mb-3" />
                <p className="text-muted mb-4">لا يوجد لديك كورسات مفعلة حالياً</p>
                <Link href="/courses">
                  <Button className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    استكشف الكورسات
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {enrollments.map((enrollment, index) => (
                <motion.div
                  key={enrollment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-white/10 overflow-hidden group">
                    <CardContent className="p-0">
                      <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <PlayCircle className="h-12 w-12 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute top-3 right-3">
                          <Badge variant="success">مفعل</Badge>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-lg mb-1">{enrollment.course?.title}</h3>
                        <p className="text-sm text-muted mb-4">{enrollment.course?.instructor_name}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-primary">{formatPrice(enrollment.course?.price || 0)}</span>
                          <Link href={`/my-courses/${enrollment.course_id}`}>
                            <Button size="sm" className="gap-2">
                              <PlayCircle className="h-4 w-4" />
                              متابعة
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}