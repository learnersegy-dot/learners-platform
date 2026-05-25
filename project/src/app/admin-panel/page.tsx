"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { useAdmin } from "@/hooks/use-admin";
import {
  Users,
  BookOpen,
  ClipboardList,
  CreditCard,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const stats = [
  { label: "المستخدمون", value: "1,245", icon: Users, trend: "+12%", positive: true },
  { label: "الكورسات", value: "62", icon: BookOpen, trend: "+5", positive: true },
  { label: "التسجيلات", value: "892", icon: ClipboardList, trend: "+23%", positive: true },
  { label: "الإيرادات", value: "45,200 ج.م", icon: CreditCard, trend: "-3%", positive: false },
];

const chartData = [
  { name: "يناير", enrollments: 65 },
  { name: "فبراير", enrollments: 85 },
  { name: "مارس", enrollments: 120 },
  { name: "أبريل", enrollments: 95 },
  { name: "مايو", enrollments: 150 },
  { name: "يونيو", enrollments: 110 },
];

const recentEnrollments = [
  { name: "أحمد محمد", course: "Next.js Masterclass", amount: "2,999 ج.م", status: "pending" },
  { name: "سارة علي", course: "Figma Design", amount: "1,999 ج.م", status: "active" },
  { name: "خالد حسن", course: "Python Data", amount: "3,499 ج.م", status: "pending" },
  { name: "نورا سامي", course: "Digital Marketing", amount: "2,499 ج.م", status: "active" },
];

export default function AdminDashboardPage() {
  const { isAdmin, loading } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAdmin) {
      router.push("/admin-panel/login");
    }
  }, [isAdmin, loading, router]);

  if (loading || !isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p className="text-muted">جاري التحقق...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background" dir="rtl">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold mb-8">لوحة التحكم</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-white/10">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <stat.icon className="h-5 w-5" />
                      </div>
                      <span className={`text-xs font-bold ${stat.positive ? "text-success" : "text-error"} flex items-center gap-1`}>
                        {stat.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {stat.trend}
                      </span>
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-white/10">
              <CardContent className="p-6">
                <h2 className="font-bold mb-6">التسجيلات الشهرية</h2>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1A1A2E",
                          border: "1px solid #1E293B",
                          borderRadius: "12px",
                          color: "#fff",
                        }}
                      />
                      <Bar dataKey="enrollments" radius={[6, 6, 0, 0]}>
                        {chartData.map((_, index) => (
                          <Cell key={index} fill={index % 2 === 0 ? "#7C3AED" : "#06B6D4"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-white/10">
              <CardContent className="p-6">
                <h2 className="font-bold mb-4">آخر التسجيلات</h2>
                <div className="space-y-4">
                  {recentEnrollments.map((enrollment, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-surface border border-white/5">
                      <div>
                        <p className="text-sm font-medium">{enrollment.name}</p>
                        <p className="text-xs text-muted">{enrollment.course}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">{enrollment.amount}</p>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${enrollment.status === "active" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"}`}>
                          {enrollment.status === "active" ? "مفعل" : "قيد المراجعة"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  );
}