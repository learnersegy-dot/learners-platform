"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { generateWhatsAppUrl } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";
import { toast } from "sonner";
import { GraduationCap, Send, Users, Video, Award } from "lucide-react";

export default function BecomeLecturerPage() {
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", specialty: "", experience: "", bio: "" });

  const handleSubmit = () => {
    if (!form.full_name || !form.phone || !form.specialty) {
      toast.error("يرجى ملء الحقول المطلوبة");
      return;
    }
    const message = `طلب انضمام كمحاضر:\nالاسم: ${form.full_name}\nالهاتف: ${form.phone}\nالبريد: ${form.email}\nالتخصص: ${form.specialty}\nالخبرة: ${form.experience}\nنبذة: ${form.bio}`;
    window.open(generateWhatsAppUrl(SITE_CONFIG.whatsappNumber, message), "_blank");
    toast.success("تم فتح واتساب مع تفاصيل طلبك");
  };

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-12">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent mb-4">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">كن محاضراً في Learners</h1>
            <p className="text-muted max-w-lg mx-auto">
              شارك خبرتك مع آلاف المتعلمين العرب. انضم لفريق المحاضرين وابدأ تأثيرك التعليمي.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Users, title: "جمهور كبير", desc: "وصول لآلاف المتعلمين المهتمين" },
              { icon: Video, title: "منصة متكاملة", desc: "أدوات تعليمية وتفاعل متقدم" },
              { icon: Award, title: "دخل مميز", desc: "نموذج عادل للعائد من كل كورس" },
            ].map((item, idx) => (
              <Card key={idx} className="border-white/10 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-white/10 max-w-2xl mx-auto">
            <CardContent className="p-6 space-y-5">
              <h2 className="text-xl font-bold text-center mb-2">قدم طلبك الآن</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>الاسم الكامل *</Label>
                  <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="محمد أحمد" />
                </div>
                <div>
                  <Label>رقم الهاتف *</Label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01xxxxxxxxx" dir="ltr" />
                </div>
              </div>
              <div>
                <Label>البريد الإلكتروني</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" dir="ltr" />
              </div>
              <div>
                <Label>التخصص الرئيسي *</Label>
                <Input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} placeholder="مثال: تطوير الويب، تصميم UI/UX..." />
              </div>
              <div>
                <Label>سنوات الخبرة</Label>
                <Input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="مثال: 3 سنوات" />
              </div>
              <div>
                <Label>نبذة عنك</Label>
                <Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="تحدث عن خبراتك وما تريد تقديمه..." />
              </div>
              <Button className="w-full gap-2" onClick={handleSubmit}>
                <Send className="h-4 w-4" />
                إرسال الطلب عبر واتساب
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}