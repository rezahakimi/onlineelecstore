"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

function isActive(pathname: string, path: string) {
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, setUser } = useAuth();

  const handleSignOut = async () => {
    await fetch("/api/auth/signout", {
      method: "POST",
      //body: JSON.stringify({ returnUrl: pathname }),
    });
    setUser(null);
    router.push("/auth/signin");
  };

  return (
    <header className="border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold">
            Admin Panel
          </Link>
          {loading ? (
            <span className="text-sm text-muted-foreground">Loading...</span>
          ) : (
            user && (
              <>
                {user.permissions.includes("user:read") && (
                  <Link
                    href="/admin/users"
                    className={
                      isActive(pathname, "/admin/users") ? "text-red-500" : ""
                    }
                  >
                    Users
                  </Link>
                )}
                {user.permissions.includes("role:read") && (
                  <Link
                    href="/admin/roles"
                    className={
                      isActive(pathname, "/admin/roles") ? "text-red-500" : ""
                    }
                  >
                    Roles
                  </Link>
                )}
                {user.permissions.includes("permission:read") && (
                  <Link
                    href="/admin/permissions"
                    className={
                      isActive(pathname, "/admin/permissions")
                        ? "text-red-500"
                        : ""
                    }
                  >
                    Permissions
                  </Link>
                )}
                {user.permissions.includes("session:read") && (
                  <Link
                    href="/admin/sessions"
                    className={
                      isActive(pathname, "/admin/sessions")
                        ? "text-red-500"
                        : ""
                    }
                  >
                    Sessions
                  </Link>
                )}
              </>
            )
          )}
        </div>
        <div className="flex items-center gap-3">
          {loading ? (
            <span className="text-sm text-muted-foreground">Loading...</span>
          ) : user ? (
            <>
              <span className="text-sm text-muted-foreground">
                {user.email}
              </span>
              <Button size="sm" variant="outline" onClick={handleSignOut}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                size="sm"
                variant={pathname === "/auth/signin" ? "default" : "ghost"}
              >
                <Link href="/auth/signin">Sign in</Link>
              </Button>
              <Button
                asChild
                size="sm"
                variant={pathname === "/auth/signup" ? "default" : "ghost"}
              >
                <Link href="/auth/signup">Sign up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
