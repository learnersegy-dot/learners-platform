"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { useAdmin } from "@/hooks/use-admin";

interface UserRow {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  role: string;
  created_at: string;
}

const mockUsers: UserRow[] = [
  { id: "1", full_name: "أحمد محمد", email: "ahmed@example.com", phone: "01012345678", role: "student", created_at: "2026-01-15" },
  { id: "2", full_name: "سارة علي", email: "sara@example.com", phone: "01098765432", role: "student", created_at: "2026-02-20" },
  { id: "3", full_name: "محمد خالد", email: "khaled@example.com", phone: "01045678901", role: "lecturer", created_at: "2026-03-10" },
  { id: "4", full_name: "نورا حسن", email: "noura@example.com", phone: "01011122233", role: "admin", created_at: "2025-12-01" },
];

export default function AdminUsersPage() {
  const { isAdmin, loading } = useAdmin();
  const router = useRouter();
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!loading && !isAdmin) router.push("/admin-panel/login");
  }, [isAdmin, loading, router]);

  const filtered = mockUsers.filter(
    (u) =>
      u.full_name.includes(search) ||
      u.email.includes(search) ||
      u.phone?.includes(search)
  );

  if (loading || !isAdmin) {
    return <div className="flex items-center justify-center min-h-screen bg-background"><p className="text-muted">جاري التحقق...</p></div>;
  }

  return (
    <div className="flex min-h-screen bg-background" dir="rtl">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">المستخدمون</h1>
            <div className="w-64">
              <Input placeholder="بحث..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          <Card className="border-white/10">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted">
                      <th className="text-right p-4">الاسم</th>
                      <th className="text-right p-4">البريد</th>
                      <th className="text-right p-4">الهاتف</th>
                      <th className="text-right p-4">الدور</th>
                      <th className="text-right p-4">تاريخ التسجيل</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id} className="border-b border-border/50 hover:bg-white/5">
                        <td className="p-4 font-medium">{row.full_name}</td>
                        <td className="p-4" dir="ltr">{row.email}</td>
                        <td className="p-4" dir="ltr">{row.phone || "—"}</td>
                        <td className="p-4">
                          <Badge variant={row.role === "admin" ? "destructive" : row.role === "lecturer" ? "secondary" : "default"}>
                            {row.role === "admin" ? "أدمن" : row.role === "lecturer" ? "محاضر" : "طالب"}
                          </Badge>
                        </td>
                        <td className="p-4 text-muted">{row.created_at}</td>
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