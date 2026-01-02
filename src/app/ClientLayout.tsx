// app/ClientLayout.tsx
"use client"; // ✅ OK here

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
// import other client-only stuff

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const { setUser } = useAuth();

  useEffect(() => {
  const checkSession = async () => {
    const res = await fetch("/api/auth/me"); // your session check endpoint
    if (res.ok) {
      const user = await res.json();
      setUser(user); // now safe in client context
    }
  };
  checkSession();
}, []);

  return (
      <div className="app-wrapper">
        {/* your nav, sidebar, etc. */}
        <main>{children}</main>
      </div>
  );
}
