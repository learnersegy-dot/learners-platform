"use client";

import Link from "next/link";
import Image from "next/image";
import { Course } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { Clock, BarChart3, Video, Radio, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col rounded-2xl border border-white/5 bg-surface overflow-hidden hover:border-primary/20 transition-all duration-300">
      <Link href={`/courses/${course.id}`} className="relative aspect-video overflow-hidden">
        <Image
          src={course.image_url || "/placeholder.svg"}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <Badge variant={course.type === "live" ? "warning" : "default"} className="gap-1">
            {course.type === "live" ? <Radio className="h-3 w-3" /> : <Video className="h-3 w-3" />}
            {course.type === "live" ? "مباشر" : "مسجل"}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-3 text-xs text-muted mb-3">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BarChart3 className="h-3.5 w-3.5" />
            {course.level}
          </span>
        </div>

        <Link href={`/courses/${course.id}`}>
          <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {course.title}
          </h3>
        </Link>

        <p className="text-sm text-muted line-clamp-2 mb-4 flex-1">
          {course.short_description || course.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-lg font-bold text-gradient">
            {course.price === 0 ? "مجاني" : formatPrice(course.price)}
          </span>
          {course.type === "recorded" && course.price > 0 ? (
            <Button
              size="sm"
              variant="ghost"
              className="gap-1"
              onClick={(e) => {
                e.preventDefault();
                addToCart(course.id);
              }}
            >
              <ShoppingCart className="h-4 w-4" />
              أضف للسلة
            </Button>
          ) : (
            <Link href={`/courses/${course.id}`}>
              <Button size="sm">التفاصيل</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}