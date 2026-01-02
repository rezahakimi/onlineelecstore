import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth/jwt";
import { container } from "@/lib/di/container";
import { AuthService } from "@/lib/services/auth.service";

const PUBLIC_PATHS = ["/auth/signin", "/auth/signup", "/api/auth"];
const ACCESS_COOKIE_MAX_AGE = Number(process.env.ACCESS_COOKIE_MAX_AGE ?? 900);
const REFRESH_COOKIE_MAX_AGE = Number(
  process.env.REFRESH_COOKIE_MAX_AGE ?? 2592000
);

function isPublic(pathname: string) {
  return PUBLIC_PATHS.some((p) => pathname.startsWith(p));
}

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
    const returnUrl = pathname + search;

  if (isPublic(pathname)) {
    return NextResponse.next();
  }

      const loginUrl = new URL("/auth/signin", req.nextUrl);
    loginUrl.searchParams.set("returnUrl", returnUrl);
    
  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;

    if (!accessToken && !refreshToken) {
    return NextResponse.redirect(loginUrl);
  } 

  try {
    if (accessToken) {
      await verifyToken(accessToken, "access");
      return NextResponse.next();
    }
  } catch {
    // fallthrough to refresh
    if (!refreshToken) {
      return NextResponse.redirect(loginUrl);
    }

    try {
      const authService = container.resolve(AuthService);
      const { accessToken: newAccess, refreshToken: newRefresh } =
        await authService.refreshTokens(refreshToken);

      const res = NextResponse.next();
      res.cookies.set("access_token", newAccess, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: ACCESS_COOKIE_MAX_AGE,
      });
      res.cookies.set("refresh_token", newRefresh, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: REFRESH_COOKIE_MAX_AGE,
      });

      return res;
    } catch {
      const res = NextResponse.redirect(loginUrl);
      res.cookies.delete("access_token");
      res.cookies.delete("refresh_token");
      return res;
    }
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|auth/signin|auth/signup|api/auth).*)",
  ],
};
