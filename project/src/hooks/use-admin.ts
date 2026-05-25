"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const ADMIN_COOKIE_NAME = "admin_session";
const ADMIN_PASSWORD_HASH = "Learners##@2026";

function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(16);
}

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAdmin = () => {
      const match = document.cookie.match(new RegExp("(^| )" + ADMIN_COOKIE_NAME + "=([^;]+)"));
      if (match && match[2] === hashPassword(ADMIN_PASSWORD_HASH)) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    };
    checkAdmin();
  }, []);

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD_HASH) {
      const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = `${ADMIN_COOKIE_NAME}=${hashPassword(password)}; expires=${expires}; path=/; SameSite=Strict`;
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    document.cookie = `${ADMIN_COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    setIsAdmin(false);
    router.push("/admin-panel/login");
  };

  return { isAdmin, loading, login, logout };
}