import { cookies } from "next/headers";

const ACCESS_COOKIE = "access_token";
const REFRESH_COOKIE = "refresh_token";

const ACCESS_COOKIE_MAX_AGE = Number(process.env.ACCESS_COOKIE_MAX_AGE ?? 900);
const REFRESH_COOKIE_MAX_AGE = Number(
  process.env.REFRESH_COOKIE_MAX_AGE ?? 2592000
);

export async function setAuthCookies(
  //res: NextResponse,
  accessToken: string,
  refreshToken: string
) {
const cookieStore = await cookies();
  cookieStore.set(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_COOKIE_MAX_AGE,
  });

  cookieStore.set(REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_COOKIE_MAX_AGE,
  });
  //return res;
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_COOKIE);
  cookieStore.delete(REFRESH_COOKIE);
}

export async function getAccessTokenFromCookies() {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_COOKIE)?.value ?? null;
}

export async function getRefreshTokenFromCookies() {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_COOKIE)?.value ?? null;
}

export async function setCookie(
  cookieKey: string,
  cookieValue: string,
  cookieMaxAge: number
) {
  const cookieStore = await cookies();
  return cookieStore.set(cookieKey, cookieValue, {
    maxAge: cookieMaxAge, // 5 minutes
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}

export async function getCookie(cookieKey: string) {
  const cookieStore = await cookies();
  return cookieStore.get(cookieKey)?.value ?? "/";
}

export async function deleteCookie(cookieKey: string) {
  const cookieStore = await cookies();
  cookieStore.delete(cookieKey);
}
