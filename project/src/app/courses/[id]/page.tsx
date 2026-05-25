"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Course } from "@/types";
import { formatPrice, generateWhatsAppUrl } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";
import { useCart } from "@/hooks/use-cart";
import { toast } from "sonner";
import {
  Clock,
  BarChart3,
  Video,
  Radio,
  ShoppingCart,
  Send,
  CheckCircle,
  BookOpen,
  User,
  ArrowLeft,
} from "lucide-react";

const coursesMap: Record<string, Course> = {
  "1": {
    id: "1",
    title: "تطوير المواقع باستخدام Next.js",
    description:
      "تعلم بناء تطبيقات ويب حديثة باستخدام Next.js 15 و React 19 مع أفضل الممارسات. يتضمن الكورس مشاريع عملية حقيقية.",
    short_description: "Next.js 15 من الصفر للاحتراف",
    price: 2999,
    type: "recorded",
    status: "available",
    image_url:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    duration: "24 ساعة",
    level: "متوسط",
    instructor_name: "أحمد محمد",
    category: "تطوير الويب",
    syllabus: [
      { title: "مقدمة في Next.js و React", duration: "2 ساعة" },
      { title: "Routing و Server Components", duration: "3 ساعات" },
      { title: "إدارة البيانات مع Supabase", duration: "4 ساعات" },
      { title: "التحكم بالstyles و Tailwind", duration: "3 ساعات" },
      { title: "المشروع النهائي", duration: "6 ساعات" },
    ],
  },
  "2": {
    id: "2",
    title: "التصميم الاحترافي باستخدام Figma",
    description: "تعلم أساسيات وتقنيات التصميم UI/UX.",
    short_description: "UI/UX Design مع Figma",
    price: 1999,
    type: "recorded",
    status: "available",
    image_url:
      "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=800&auto=format&fit=crop",
    duration: "18 ساعة",
    level: "مبتدئ",
    instructor_name: "سارة علي",
    category: "تصميم",
  },
  "3": {
    id: "3",
    title: "تحليل البيانات باستخدام Python",
    description: "تعلم تحليل البيانات والتعلم الآلي.",
    short_description: "Data Science مع Python",
    price: 3499,
    type: "live",
    status: "available",
    image_url:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
    duration: "30 ساعة",
    level: "متقدم",
    instructor_name: "محمد خالد",
    category: "علوم البيانات",
  },
  "4": {
    id: "4",
    title: "التسويق الرقمي الشامل",
    description: "تعلم استراتيجيات التسويق الرقمي.",
    short_description: "Digital Marketing Masterclass",
    price: 2499,
    type: "recorded",
    status: "available",
    image_url:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
    duration: "20 ساعة",
    level: "مبتدئ",
    instructor_name: "نورا حسن",
    category: "تسويق رقمي",
  },
  "5": {
    id: "5",
    title: "إدارة الأعمال للمبتدئين",
    description: "تعلم أساسيات إدارة الأعمال.",
    short_description: "Business Essentials",
    price: 1799,
    type: "recorded",
    status: "available",
    image_url:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop",
    duration: "15 ساعة",
    level: "مبتدئ",
    instructor_name: "عمر سامي",
    category: "إدارة الأعمال",
  },
  "6": {
    id: "6",
    title: "اللغة الإنجليزية للأعمال",
    description: "تعلم الإنجليزية المطلوبة في بيئة العمل.",
    short_description: "Business English",
    price: 1499,
    type: "live",
    status: "available",
    image_url:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop",
    duration: "22 ساعة",
    level: "متوسط",
    instructor_name: "لينا أحمد",
    category: "لغات",
  },
};

export default function CourseDetailPage() {
  const params = useParams();
  const course = coursesMap[params.id as string];
  const { addToCart } = useCart();
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyForm, setApplyForm] = useState({ full_name: "", phone: "", email: "", notes: "" });

  if (!course) {
    return (
      <div className="pt-32 text-center">
        <p className="text-muted">الكورس غير موجود</p>
        <Link href="/courses">
          <Button className="mt-4 gap-2">
            <ArrowLeft className="h-4 w-4" />
            العودة للكورسات
          </Button>
        </Link>
      </div>
    );
  }

  const handleApplySubmit = () => {
    if (!applyForm.full_name || !applyForm.phone) {
      toast.error("يرجى ملء الاسم ورقم الهاتف");
      return;
    }
    const message = `طلب كورس مباشر:\nالاسم: ${applyForm.full_name}\nالهاتف: ${applyForm.phone}\nالبريد: ${applyForm.email}\nالكورس: ${course.title}\nملاحظات: ${applyForm.notes}`;
    window.open(generateWhatsAppUrl(SITE_CONFIG.whatsappNumber, message), "_blank");
    setApplyModalOpen(false);
    toast.success("تم فتح واتساب مع تفاصيل الطلب");
  };

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/5">
                <Image src={course.image_url || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
                <div className="absolute top-4 right-4">
                  <Badge variant={course.type === "live" ? "warning" : "default"} className="gap-1">
                    {course.type === "live" ? <Radio className="h-3 w-3" /> : <Video className="h-3 w-3" />}
                    {course.type === "live" ? "كورس مباشر" : "كورس مسجل"}
                  </Badge>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 text-sm text-muted mb-3">
                  <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> {course.category}</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {course.duration}</span>
                  <span className="flex items-center gap-1"><BarChart3 className="h-4 w-4" /> {course.level}</span>
                  <span className="flex items-center gap-1"><User className="h-4 w-4" /> {course.instructor_name}</span>
                </div>
                <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
                <p className="text-muted leading-relaxed">{course.description}</p>
              </div>

              {course.syllabus && course.syllabus.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">محتوى الكورس</h2>
                  <div className="space-y-3">
                    {course.syllabus.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-surface border border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                            {idx + 1}
                          </div>
                          <span className="font-medium">{item.title}</span>
                        </div>
                        <span className="text-sm text-muted">{item.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="border border-white/10">
                <CardContent className="p-6 space-y-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-gradient">{course.price === 0 ? "مجاني" : formatPrice(course.price)}</p>
                  </div>

                  {course.type === "recorded" ? (
                    <div className="space-y-3">
                      <Button className="w-full gap-2" onClick={() => addToCart(course.id)}>
                        <ShoppingCart className="h-4 w-4" />
                        أضف للسلة
                      </Button>
                      <Link href={`/checkout?course=${course.id}`}>
                        <Button variant="secondary" className="w-full">
                          اشترِ الآن
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Button className="w-full gap-2" onClick={() => setApplyModalOpen(true)}>
                      <Send className="h-4 w-4" />
                      تقديم للكورس المباشر
                    </Button>
                  )}

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-muted">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>وصول دائم للمحتوى</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>شهادة إتمام معتمدة</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>دعم فني مباشر</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>

      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md bg-elevated rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-bold mb-4">تقديم للكورس المباشر</h3>
            <div className="space-y-4">
              <div>
                <Label>الاسم الكامل *</Label>
                <Input value={applyForm.full_name} onChange={(e) => setApplyForm({ ...applyForm, full_name: e.target.value })} placeholder="أدخل اسمك الكامل" />
              </div>
              <div>
                <Label>رقم الهاتف *</Label>
                <Input value={applyForm.phone} onChange={(e) => setApplyForm({ ...applyForm, phone: e.target.value })} placeholder="01xxxxxxxxx" dir="ltr" />
              </div>
              <div>
                <Label>البريد الإلكتروني</Label>
                <Input value={applyForm.email} onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })} placeholder="email@example.com" dir="ltr" />
              </div>
              <div>
                <Label>ملاحظات</Label>
                <Textarea value={applyForm.notes} onChange={(e) => setApplyForm({ ...applyForm, notes: e.target.value })} placeholder="أي ملاحظات إضافية..." />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={handleApplySubmit}>تأكيد</Button>
                <Button variant="secondary" className="flex-1" onClick={() => setApplyModalOpen(false)}>إلغاء</Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}