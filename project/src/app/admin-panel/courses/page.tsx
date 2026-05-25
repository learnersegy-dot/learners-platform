"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { useAdmin } from "@/hooks/use-admin";
import { Course } from "@/types";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { toast } from "sonner";

const mockCourses: Course[] = [
  { id: "1", title: "Next.js Masterclass", price: 2999, type: "recorded", status: "available", category: "تطوير الويب", instructor_name: "أحمد محمد", duration: "24 ساعة" },
  { id: "2", title: "Figma Design", price: 1999, type: "recorded", status: "available", category: "تصميم", instructor_name: "سارة علي", duration: "18 ساعة" },
  { id: "3", title: "Python Data Science", price: 3499, type: "live", status: "available", category: "علوم البيانات", instructor_name: "محمد خالد", duration: "30 ساعة" },
];

export default function AdminCoursesPage() {
  const { isAdmin, loading } = useAdmin();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState<Partial<Course>>({ type: "recorded", status: "available", price: 0 });

  useEffect(() => {
    if (!loading && !isAdmin) router.push("/admin-panel/login");
  }, [isAdmin, loading, router]);

  const handleSave = () => {
    if (!form.title || !form.price) {
      toast.error("يرجى ملء العنوان والسعر");
      return;
    }
    if (editing) {
      setCourses((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...form } as Course : c)));
      toast.success("تم التحديث");
    } else {
      const newCourse: Course = {
        id: Date.now().toString(),
        title: form.title || "",
        description: form.description || "",
        price: form.price || 0,
        type: (form.type as any) || "recorded",
        status: (form.status as any) || "available",
        category: form.category || "",
        instructor_name: form.instructor_name || "",
        duration: form.duration || "",
      };
      setCourses((prev) => [newCourse, ...prev]);
      toast.success("تم الإضافة");
    }
    setShowForm(false);
    setEditing(null);
    setForm({ type: "recorded", status: "available", price: 0 });
  };

  const handleDelete = (id: string) => {
    if (confirm("هل أنت متأكد من الحذف؟")) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      toast.success("تم الحذف");
    }
  };

  const startEdit = (course: Course) => {
    setEditing(course);
    setForm(course);
    setShowForm(true);
  };

  if (loading || !isAdmin) {
    return <div className="flex items-center justify-center min-h-screen bg-background"><p className="text-muted">جاري التحقق...</p></div>;
  }

  return (
    <div className="flex min-h-screen bg-background" dir="rtl">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">إدارة الكورسات</h1>
            <Button className="gap-2" onClick={() => { setShowForm(true); setEditing(null); setForm({ type: "recorded", status: "available", price: 0 }); }}>
              <Plus className="h-4 w-4" /> كورس جديد
            </Button>
          </div>

          {showForm && (
            <Card className="border-white/10 mb-8">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold">{editing ? "تعديل الكورس" : "كورس جديد"}</h2>
                  <Button variant="ghost" size="icon" onClick={() => setShowForm(false)}><X className="h-4 w-4" /></Button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><Label>العنوان</Label><Input value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
                  <div><Label>السعر (ج.م)</Label><Input type="number" value={form.price || 0} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} /></div>
                  <div><Label>النوع</Label>
                    <Select value={form.type} onValueChange={(v: any) => setForm({ ...form, type: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent><SelectItem value="recorded">مسجل</SelectItem><SelectItem value="live">مباشر</SelectItem></SelectContent>
                    </Select>
                  </div>
                  <div><Label>الحالة</Label>
                    <Select value={form.status} onValueChange={(v: any) => setForm({ ...form, status: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent><SelectItem value="available">متاح</SelectItem><SelectItem value="draft">مسودة</SelectItem><SelectItem value="archived">مؤرشف</SelectItem></SelectContent>
                    </Select>
                  </div>
                  <div><Label>التصنيف</Label><Input value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
                  <div><Label>المحاضر</Label><Input value={form.instructor_name || ""} onChange={(e) => setForm({ ...form, instructor_name: e.target.value })} /></div>
                  <div><Label>المدة</Label><Input value={form.duration || ""} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></div>
                </div>
                <div><Label>الوصف</Label><Textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
                <Button onClick={handleSave}>{editing ? "حفظ التغييرات" : "إنشاء الكورس"}</Button>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {courses.map((course) => (
              <Card key={course.id} className="border-white/10">
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold">{course.title}</h3>
                      <Badge variant={course.type === "live" ? "warning" : "default"}>{course.type === "live" ? "مباشر" : "مسجل"}</Badge>
                      <Badge variant="secondary">{course.status === "available" ? "متاح" : course.status}</Badge>
                    </div>
                    <p className="text-sm text-muted">{course.category} · {course.instructor_name} · {course.duration}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary ml-4">{course.price} ج.م</span>
                    <Button variant="ghost" size="icon" onClick={() => startEdit(course)}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-error" onClick={() => handleDelete(course.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}