"use server";

import { redirect } from "next/navigation";
import { setAuthCookies } from "@/lib/auth/cookies";

interface FormState {
  error?: string;
}

export async function loginAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const redirectTo = (formData.get("returnUrl") as string) || "/";

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  try {
    const res = await fetch(`${baseUrl}/api/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.status === 401) {
      const body = await res.json().catch(() => null);
      return {
        error: body?.message || "Invalid email or password",
      };
    }

    if (!res.ok) {
      return {
        error: "Unable to sign in. Please try again.",
      };
    }

    const data = await res.json();
    await setAuthCookies(data.accessToken, data.refreshToken);
  } catch {
    return {
      error: "Network error. Please try again.",
    };
  }

  redirect(redirectTo);
}
