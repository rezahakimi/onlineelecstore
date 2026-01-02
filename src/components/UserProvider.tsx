'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export type User = { id: string; email: string; name?: string | null; role: string } | null;

type Context = { user: User; loading: boolean; refreshUser: () => Promise<void>; signOut: () => Promise<void> };
const UserContext = createContext<Context | undefined>(undefined);

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be inside UserProvider');
  return ctx;
}

export function UserProvider({ initialUser, children }: { initialUser: User; children: React.ReactNode }) {
  const [user, setUser] = useState<User>(initialUser);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function refreshUser() {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include', cache: 'no-store' });
      if (!res.ok) {
        setUser(null);
        return;
      }
      const { user: u } = await res.json();
      setUser(u ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    setLoading(true);
    try {
      await fetch('/api/auth/signout', { method: 'POST', credentials: 'include' });
      setUser(null);
      router.push('/signin');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialUser) refreshUser().catch(()=>{});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <UserContext.Provider value={{ user, loading, refreshUser, signOut }}>{children}</UserContext.Provider>;
}
