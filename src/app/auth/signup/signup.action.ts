/* export async function signupAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = (formData.get("name") as string) || undefined;

  const user = await registerAction({ email, password, name });
  return { user: { id: user.id, email: user.email, role: user.role } };
} */

"use server";

import { redirect } from "next/navigation";

interface FormState {
  error?: string;
}

export async function signUpAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = (formData.get("name") as string) || undefined;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  try {
    const res = await fetch(`${baseUrl}/api/auth/signup`, {
        method: "POST",
        body: JSON.stringify({ email, password, name }),
        headers: { "Content-Type": "application/json" },
      });

/*     if (res.status === 401) {
      const body = await res.json().catch(() => null);
      return {
        error: body?.message || "Invalid email or password",
      };
    } */

    if (!res.ok) {
      return {
        error: "Unable to sign up. Please try again.",
      };
    }

   // const data = await res.json();
  } catch {
    return {
      error: "Network error. Please try again.",
    };
  }

  redirect("/auth/signin");
}
