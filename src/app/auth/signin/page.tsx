'use client';
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loginAction } from "./signin.action";
import { useActionState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from "sonner";

// type Props = {
//   searchParams: Promise<{ returnUrl?: string }>;
// };
interface FormState {
  error?: string;
}
export default function SignInPage(
  //{ searchParams }: Props
  ) {
const initialState: FormState = { error: undefined };
  const [state, formAction, isPending] = useActionState(loginAction, initialState);
  
// const { returnUrl } = await searchParams;
  //const redirectTo = returnUrl || "/";
const searchParams = useSearchParams();
const redirectTo = searchParams.get('returnUrl') || "/";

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
          <CardTitle>Sign in</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" action={formAction}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" autoComplete="email" name="email" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                autoComplete="current-password"
                name="password"
                required
              />
            </div>
            <input type="hidden" name="returnUrl" value={redirectTo} />
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}