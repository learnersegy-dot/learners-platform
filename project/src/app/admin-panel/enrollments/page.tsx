"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { useAdmin } from "@/hooks/use-admin";
import { CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

interface EnrollmentRow {
  id: string;
  user_name: string;
  course_title: string;
  amount: string;
  status: "pending" | "active" | "rejected";
  method: string;
  date: string;
}

const mockEnrollments: EnrollmentRow[] = [
  { id: "1", user_name: "أحمد محمد", course_title: "Next.js Masterclass", amount: "2,999 ج.م", status: "pending", method: "فودافون كاش", date: "2026-05-20" },
  { id: "2", user_name: "سارة علي", course_title: "Figma Design", amount: "1,999 ج.م", status: "active", method: "إنستا باي", date: "2026-05-18" },
  { id: "3", user_name: "خالد حسن", course_title: "Python Data Science", amount: "3,499 ج.م", status: "pending", method: "فودافون كاش", date: "2026-05-22" },
  { id: "4", user_name: "نورا سامي", course_title: "Digital Marketing", amount: "2,499 ج.م", status: "active", method: "إنستا باي", date: "2026-05-15" },
];

export default function AdminEnrollmentsPage() {
  const { isAdmin, loading } = useAdmin();
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");
  const [rows, setRows] = useState<EnrollmentRow[]>(mockEnrollments);

  useEffect(() => {
    if (!loading && !isAdmin) router.push("/admin-panel/login");
  }, [isAdmin, loading, router]);

  const handleAction = (id: string, action: "active" | "rejected") => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: action } : r)));
    toast.success(action === "active" ? "تم قبول الطلب" : "تم رفض الطلب");
  };

  const filtered = rows.filter((r) => (filter === "all" ? true : r.status === filter));

  if (loading || !isAdmin) {
    return <div className="flex items-center justify-center min-h-screen bg-background"><p className="text-muted">جاري التحقق...</p></div>;
  }

  return (
    <div className="flex min-h-screen bg-background" dir="rtl">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">التسجيلات والمدفوعات</h1>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="الحالة" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">الكل</SelectItem>
                <SelectItem value="pending">قيد المراجعة</SelectItem>
                <SelectItem value="active">مفعل</SelectItem>
                <SelectItem value="rejected">مرفوض</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card className="border-white/10">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted">
                      <th className="text-right p-4">المتعلم</th>
                      <th className="text-right p-4">الكورس</th>
                      <th className="text-right p-4">المبلغ</th>
                      <th className="text-right p-4">طريقة الدفع</th>
                      <th className="text-right p-4">التاريخ</th>
                      <th className="text-right p-4">الحالة</th>
                      <th className="text-right p-4">إجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="p-4 font-medium">{row.user_name}</td>
                        <td className="p-4">{row.course_title}</td>
                        <td className="p-4 font-bold text-primary">{row.amount}</td>
                        <td className="p-4">{row.method}</td>
                        <td className="p-4 text-muted">{row.date}</td>
                        <td className="p-4">
                          <Badge variant={row.status === "active" ? "success" : row.status === "rejected" ? "destructive" : "warning"}>
                            {row.status === "active" ? "مفعل" : row.status === "rejected" ? "مرفوض" : "قيد المراجعة"}
                          </Badge>
                        </td>
                        <td className="p-4">
                          {row.status === "pending" && (
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost" className="text-success h-8 w-8 p-0" onClick={() => handleAction(row.id, "active")}>
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost" className="text-error h-8 w-8 p-0" onClick={() => handleAction(row.id, "rejected")}>
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}