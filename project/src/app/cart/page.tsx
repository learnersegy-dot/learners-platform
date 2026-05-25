"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { CartItem } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Trash2, ShoppingCart, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function CartPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    fetchCart();
  }, [user]);

  const fetchCart = async () => {
    const { data, error } = await supabase
      .from("cart_items")
      .select("*, course:courses(*)")
      .eq("user_id", user!.id);
    if (!error && data) setItems(data as CartItem[]);
    setLoading(false);
  };

  const removeItem = async (id: string) => {
    const { error } = await supabase.from("cart_items").delete().eq("id", id);
    if (error) {
      toast.error("حدث خطأ أثناء الحذف");
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success("تم الحذف من السلة");
  };

  const total = items.reduce((sum, item) => sum + (item.course?.price || 0), 0);

  if (loading) {
    return (
      <div className="pt-32 text-center">
        <p className="text-muted">جاري التحميل...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-32 pb-16 text-center">
        <ShoppingCart className="h-12 w-12 mx-auto text-muted mb-4" />
        <h2 className="text-xl font-bold mb-2">يرجى تسجيل الدخول</h2>
        <p className="text-muted mb-4">يجب تسجيل الدخول لعرض سلة المشتريات</p>
        <Link href="/auth/login">
          <Button>تسجيل الدخول</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-16 text-center">
        <ShoppingCart className="h-12 w-12 mx-auto text-muted mb-4" />
        <h2 className="text-xl font-bold mb-2">السلة فارغة</h2>
        <p className="text-muted mb-4">أضف كورسات للسلة للمتابعة</p>
        <Link href="/courses">
          <Button className="gap-2">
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
          <h1 className="text-3xl font-bold mb-8">سلة المشتريات</h1>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-xl overflow-hidden shrink-0">
                      <Image src={item.course?.image_url || "/placeholder.svg"} alt={item.course?.title || ""} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{item.course?.title}</h3>
                      <p className="text-sm text-muted">{item.course?.instructor_name}</p>
                      <p className="text-primary font-bold mt-1">{formatPrice(item.course?.price || 0)}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-error" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="border-white/10">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold text-lg">ملخص الطلب</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">المجموع</span>
                    <span className="font-bold">{formatPrice(total)}</span>
                  </div>
                  <Link href="/checkout">
                    <Button className="w-full">إتمام الشراء</Button>
                  </Link>
                  <Link href="/courses">
                    <Button variant="ghost" className="w-full text-sm">
                      مواصلة التسوق
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}