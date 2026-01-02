"use client";

import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { signUpAction } from "./signup.action";

interface FormState {
  error?: string;
}

export default function SignUpPage() {
  const initialState: FormState = { error: undefined };
    const [state, formAction, isPending] = useActionState(signUpAction, initialState);
  //const router = useRouter();
  //const [email, setEmail] = useState("");
 // const [name, setName] = useState("");
  //const [password, setPassword] = useState("");
 // const [loading, setLoading] = useState(false);

  /* const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password, name }),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        toast("Sign up failed");
        return;
      }

      toast("Account created. Please sign in." );
      router.push("/auth/signin");
    } finally {
      setLoading(false);
    }
  }; */

  useEffect(() => {
      if (state?.error) {
        toast.error(state.error);
      }
     // if (state?.success) {
     //   toast.success('Signed in successfully!');
     // }
    }, [state]);


  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign up</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4"  action={formAction}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input
                name="name"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                autoComplete="email"
                name="email"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                autoComplete="new-password"
                name="password"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Signing up..." : "Sign up"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
