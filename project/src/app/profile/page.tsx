"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Enrollment, Profile } from "@/types";
import { formatDate, formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import { BookOpen, ArrowLeft, Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const [{ data: p }, { data: e }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).single(),
        supabase.from("enrollments").select("*, course:courses(*)").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);
      if (p) setProfile(p);
      if (e) setEnrollments(e as Enrollment[]);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="pt-32 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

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

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">حسابي</h1>
            <p className="text-muted">إدارة بياناتك وكورساتك</p>
          </div>

          <Card className="border-white/10 mb-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold">
                  {profile?.full_name?.charAt(0) || user.email?.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold">{profile?.full_name || "المستخدم"}</h2>
                  <p className="text-sm text-muted" dir="ltr">{user.email}</p>
                  <Badge variant="secondary" className="mt-1">
                    {profile?.role === "student" ? "طالب" : profile?.role === "lecturer" ? "محاضر" : "أدمن"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">كورساتي</h2>
            <Link href="/courses">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                اكتشف كورسات جديدة
              </Button>
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <Card className="border-white/10">
              <CardContent className="p-8 text-center">
                <BookOpen className="h-10 w-10 mx-auto text-muted mb-3" />
                <p className="text-muted">لم تشترِ أي كورس بعد</p>
                <Link href="/courses">
                  <Button className="mt-4 gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    تصفح الكورسات
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {enrollments.map((enrollment) => (
                <Card key={enrollment.id} className="border-white/10 overflow-hidden">
                  <CardContent className="p-4 flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold">{enrollment.course?.title}</h3>
                        <Badge
                          variant={
                            enrollment.status === "active"
                              ? "success"
                              : enrollment.status === "pending"
                              ? "warning"
                              : "destructive"
                          }
                        >
                          {enrollment.status === "active"
                            ? "نشط"
                            : enrollment.status === "pending"
                            ? "قيد المراجعة"
                            : "مرفوض"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted mb-1">
                        {enrollment.course?.instructor_name} · {enrollment.course?.duration}
                      </p>
                      <p className="text-xs text-muted">{formatDate(enrollment.created_at || new Date().toISOString())}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-primary">
                        {formatPrice(enrollment.course?.price || 0)}
                      </span>
                      {enrollment.status === "active" && (
                        <Link href={`/my-courses/${enrollment.course_id}`}>
                          <Button size="sm">مشاهدة</Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}