"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { CartItem, Course } from "@/types";
import { formatPrice, generateWhatsAppUrl } from "@/lib/utils";
import { SITE_CONFIG, PAYMENT_METHODS } from "@/lib/constants";
import { toast } from "sonner";
import { ArrowLeft, Upload, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const directCourseId = searchParams.get("course");
  const [items, setItems] = useState<CartItem[]>([]);
  const [directCourse, setDirectCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ full_name: "", phone: "", payment_method: "", notes: "" });
  const [receipt, setReceipt] = useState<File | null>(null);
  const supabase = createClient();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    if (directCourseId) {
      supabase.from("courses").select("*").eq("id", directCourseId).single().then(({ data, error }) => {
        if (!error && data) setDirectCourse(data);
        setLoading(false);
      });
    } else {
      supabase.from("cart_items").select("*, course:courses(*)").eq("user_id", user.id).then(({ data, error }) => {
        if (!error && data) setItems(data as CartItem[]);
        setLoading(false);
      });
    }
  }, [user, directCourseId]);

  const total = directCourse
    ? directCourse.price
    : items.reduce((sum, item) => sum + (item.course?.price || 0), 0);
  const courseNames = directCourse
    ? directCourse.title
    : items.map((i) => i.course?.title).join(", ");

  const handleSubmit = async () => {
    if (!form.full_name || !form.phone || !form.payment_method) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    setSubmitting(true);

    let receiptUrl = "";
    if (receipt) {
      const fileExt = receipt.name.split(".").pop();
      const fileName = `${user!.id}-${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from("receipts")
        .upload(fileName, receipt);
      if (!uploadError) {
        const { data } = supabase.storage.from("receipts").getPublicUrl(fileName);
        receiptUrl = data.publicUrl;
      }
    }

    const courseIds = directCourse ? [directCourse.id] : items.map((i) => i.course?.id);
    const enrollments = courseIds.map((cid) => ({
      user_id: user!.id,
      course_id: cid,
      status: "pending",
      payment_method: form.payment_method,
      receipt_url: receiptUrl || null,
    }));

    const { error } = await supabase.from("enrollments").insert(enrollments as any);
    setSubmitting(false);

    if (error) {
      toast.error("حدث خطأ أثناء إرسال الطلب");
      return;
    }

    const message = `طلب تسجيل جديد:\nالاسم: ${form.full_name}\nالهاتف: ${form.phone}\nالكورس: ${courseNames}\nالنوع: مسجل\nالمبلغ: ${total} ج.م\nطريقة الدفع: ${form.payment_method}${receiptUrl ? "\n[صورة التحويل: " + receiptUrl + "]" : ""}`;
    window.open(generateWhatsAppUrl(SITE_CONFIG.whatsappNumber, message), "_blank");

    if (!directCourseId) {
      await supabase.from("cart_items").delete().eq("user_id", user!.id);
    }

    toast.success("تم إرسال الطلب! سيتم التواصل معك قريباً.");
    window.location.href = "/profile";
  };

  if (!user) {
    return (
      <div className="pt-32 pb-16 text-center">
        <h2 className="text-xl font-bold mb-2">يرجى تسجيل الدخول</h2>
        <p className="text-muted mb-4">يجب تسجيل الدخول لإتمام الشراء</p>
        <Link href="/auth/login">
          <Button>تسجيل الدخول</Button>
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

  if (!directCourse && items.length === 0) {
    return (
      <div className="pt-32 pb-16 text-center">
        <h2 className="text-xl font-bold mb-2">السلة فارغة</h2>
        <Link href="/courses">
          <Button className="mt-4 gap-2">
            <ArrowLeft className="h-4 w-4" />
            استكشف الكورسات
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-8">إتمام الشراء</h1>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-white/10">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold text-lg">بياناتك</h3>
                  <div>
                    <Label>الاسم الكامل *</Label>
                    <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="محمد أحمد" required />
                  </div>
                  <div>
                    <Label>رقم الهاتف *</Label>
                    <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01xxxxxxxxx" dir="ltr" required />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-white/10">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold text-lg">الدفع</h3>
                  <div>
                    <Label>طريقة الدفع *</Label>
                    <Select value={form.payment_method} onValueChange={(v) => setForm({ ...form, payment_method: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر طريقة الدفع" />
                      </SelectTrigger>
                      <SelectContent>
                        {PAYMENT_METHODS.map((m) => (
                          <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {form.payment_method && (
                    <div className="rounded-xl bg-surface border border-white/5 p-4 text-sm text-muted space-y-2">
                      <p className="font-semibold text-white">تفاصيل التحويل:</p>
                      <p>فودافون كاش: 01000000000 (باسم: Learners)</p>
                      <p>إنستا باي: learners@instapay (باسم: Learners Edu)</p>
                      <p className="text-xs mt-2">يرجى تحويل المبلغ المذكور ثم رفع صورة الإيصال.</p>
                    </div>
                  )}

                  <div>
                    <Label>صورة الإيصال</Label>
                    <div className="mt-2">
                      <label className="flex items-center justify-center gap-2 w-full h-24 rounded-xl border-2 border-dashed border-border bg-elevated cursor-pointer hover:border-primary/50 transition-colors">
                        <Upload className="h-5 w-5 text-muted" />
                        <span className="text-sm text-muted">{receipt ? receipt.name : "اضغط لرفع صورة الإيصال"}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => setReceipt(e.target.files?.[0] || null)} />
                      </label>
                    </div>
                  </div>

                  <div>
                    <Label>ملاحظات</Label>
                    <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="أي ملاحظات إضافية..." />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="border-white/10">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold text-lg">ملخص الطلب</h3>
                  <div className="space-y-3 text-sm">
                    {directCourse ? (
                      <div className="flex justify-between">
                        <span className="text-muted truncate max-w-[60%]">{directCourse.title}</span>
                        <span className="font-medium">{formatPrice(directCourse.price)}</span>
                      </div>
                    ) : (
                      items.map((item) => (
                        <div key={item.id} className="flex justify-between">
                          <span className="text-muted truncate max-w-[60%]">{item.course?.title}</span>
                          <span className="font-medium">{formatPrice(item.course?.price || 0)}</span>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>المجموع</span>
                    <span className="text-gradient">{formatPrice(total)}</span>
                  </div>
                  <Button className="w-full gap-2" onClick={handleSubmit} disabled={submitting}>
                    <CreditCard className="h-4 w-4" />
                    {submitting ? "جاري الإرسال..." : "تأكيد الشراء"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}