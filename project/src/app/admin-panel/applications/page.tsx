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

interface AppRow {
  id: string;
  name: string;
  type: "live_course" | "lecturer";
  course_or_specialty: string;
  phone: string;
  status: "pending" | "approved" | "rejected";
  date: string;
}

const mockApps: AppRow[] = [
  { id: "1", name: "محمد أحمد", type: "live_course", course_or_specialty: "Python Data Science", phone: "01012345678", status: "pending", date: "2026-05-21" },
  { id: "2", name: "ليلى سامي", type: "lecturer", course_or_specialty: "تصميم UI/UX", phone: "01098765432", status: "pending", date: "2026-05-20" },
  { id: "3", name: "عمر خالد", type: "live_course", course_or_specialty: "Digital Marketing", phone: "01045678901", status: "approved", date: "2026-05-18" },
];

export default function AdminApplicationsPage() {
  const { isAdmin, loading } = useAdmin();
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");
  const [rows, setRows] = useState<AppRow[]>(mockApps);

  useEffect(() => {
    if (!loading && !isAdmin) router.push("/admin-panel/login");
  }, [isAdmin, loading, router]);

  const handleAction = (id: string, action: "approved" | "rejected") => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: action } : r)));
    toast.success(action === "approved" ? "تم قبول الطلب" : "تم رفض الطلب");
  };

  const filtered = rows.filter((r) => {
    if (filter === "all") return true;
    if (filter === "lecturer") return r.type === "lecturer";
    if (filter === "live_course") return r.type === "live_course";
    return r.status === filter;
  });

  if (loading || !isAdmin) {
    return <div className="flex items-center justify-center min-h-screen bg-background"><p className="text-muted">جاري التحقق...</p></div>;
  }

  return (
    <div className="flex min-h-screen bg-background" dir="rtl">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">الطلبات</h1>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48"><SelectValue placeholder="الفلتر" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">الكل</SelectItem>
                <SelectItem value="live_course">كورسات مباشرة</SelectItem>
                <SelectItem value="lecturer">محاضرين</SelectItem>
                <SelectItem value="pending">قيد المراجعة</SelectItem>
                <SelectItem value="approved">مقبول</SelectItem>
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
                      <th className="text-right p-4">الاسم</th>
                      <th className="text-right p-4">النوع</th>
                      <th className="text-right p-4">التفاصيل</th>
                      <th className="text-right p-4">الهاتف</th>
                      <th className="text-right p-4">التاريخ</th>
                      <th className="text-right p-4">الحالة</th>
                      <th className="text-right p-4">إجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="p-4 font-medium">{row.name}</td>
                        <td className="p-4">
                          <Badge variant={row.type === "lecturer" ? "secondary" : "default"}>
                            {row.type === "lecturer" ? "محاضر" : "كورس مباشر"}
                          </Badge>
                        </td>
                        <td className="p-4">{row.course_or_specialty}</td>
                        <td className="p-4" dir="ltr">{row.phone}</td>
                        <td className="p-4 text-muted">{row.date}</td>
                        <td className="p-4">
                          <Badge variant={row.status === "approved" ? "success" : row.status === "rejected" ? "destructive" : "warning"}>
                            {row.status === "approved" ? "مقبول" : row.status === "rejected" ? "مرفوض" : "قيد المراجعة"}
                          </Badge>
                        </td>
                        <td className="p-4">
                          {row.status === "pending" && (
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost" className="text-success h-8 w-8 p-0" onClick={() => handleAction(row.id, "approved")}>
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