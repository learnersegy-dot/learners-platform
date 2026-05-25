"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/hooks/use-admin";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  FileText,
  Users,
  LogOut,
  GraduationCap,
} from "lucide-react";

const navItems = [
  { href: "/admin-panel", label: "الرئيسية", icon: LayoutDashboard },
  { href: "/admin-panel/courses", label: "الكورسات", icon: BookOpen },
  { href: "/admin-panel/enrollments", label: "التسجيلات", icon: ClipboardList },
  { href: "/admin-panel/applications", label: "الطلبات", icon: FileText },
  { href: "/admin-panel/users", label: "المستخدمون", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAdmin();

  return (
    <aside className="w-64 min-h-screen bg-surface border-l border-border flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
          <GraduationCap className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold">Admin</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-error hover:bg-error/10 transition-all"
        >
          <LogOut className="h-4 w-4" />
          خروج
        </button>
      </div>
    </aside>
  );
}