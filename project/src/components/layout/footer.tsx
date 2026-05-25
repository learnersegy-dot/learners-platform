import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              منصة تعليمية عربية تساعدك على تعلم المهارات العملية المطلوبة في سوق العمل.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-sm text-muted hover:text-white transition-colors">
                  الكورسات
                </Link>
              </li>
              <li>
                <Link href="/become-lecturer" className="text-sm text-muted hover:text-white transition-colors">
                  كن محاضراً
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">المساعدة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/auth/login" className="text-sm text-muted hover:text-white transition-colors">
                  تسجيل الدخول
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="text-sm text-muted hover:text-white transition-colors">
                  إنشاء حساب
                </Link>
              </li>
              <li>
                <span className="text-sm text-muted">الأسئلة الشائعة</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted">
                <Phone className="h-4 w-4" />
                <span dir="ltr">{SITE_CONFIG.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted">
                <Mail className="h-4 w-4" />
                <span dir="ltr">{SITE_CONFIG.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4" />
                <span>مصر</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. جميع الحقوق محفوظة.
          </p>
          <p className="text-sm text-muted">
            صنع بإتقان لدعم التعلم العربي
          </p>
        </div>
      </div>
    </footer>
  );
}