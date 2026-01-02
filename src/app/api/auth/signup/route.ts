import { NextResponse } from "next/server";
import { container } from "@/lib/di/container";
import { AuthService } from "@/lib/services/auth.service";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password, name } = body;

  const authService = container.resolve(AuthService);

  try {
    const user = await authService.register({ email, password, name });
    return NextResponse.json({ user }, { status: 201 });
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error("Signup error:", e.message);
    } else {
      console.error("Signup error:", String(e));
    }
    return NextResponse.json(
      { error: "Failed to register user" },
      { status: 400 }
    );
  }
}
