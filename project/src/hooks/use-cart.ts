"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "./use-auth";
import { toast } from "sonner";

export function useCart() {
  const [count, setCount] = useState(0);
  const { user } = useAuth();
  const supabase = createClient();

  useEffect(() => {
    if (!user) {
      setCount(0);
      return;
    }

    const fetchCount = async () => {
      const { count: c, error } = await supabase
        .from("cart_items")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);

      if (!error && c !== null) {
        setCount(c);
      }
    };

    fetchCount();

    const channel = supabase
      .channel("cart_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "cart_items", filter: `user_id=eq.${user.id}` },
        () => fetchCount()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const addToCart = async (courseId: string) => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return false;
    }

    const { error } = await supabase.from("cart_items").insert({
      user_id: user.id,
      course_id: courseId,
    });

    if (error) {
      if (error.code === "23505") {
        toast.info("الكورس موجود في السلة بالفعل");
      } else {
        toast.error("حدث خطأ أثناء الإضافة للسلة");
      }
      return false;
    }

    toast.success("تمت الإضافة للسلة");
    return true;
  };

  const removeFromCart = async (cartItemId: string) => {
    const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);

    if (error) {
      toast.error("حدث خطأ أثناء الحذف");
      return false;
    }

    toast.success("تم الحذف من السلة");
    return true;
  };

  return { count, addToCart, removeFromCart };
}