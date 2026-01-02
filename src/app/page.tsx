'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
//import { SignoutButton } from '@/components/SignoutButton';

export default function Home() {
  // const { data: session, status } = useSession();

  /* if (status === 'loading') {
    return <p>Loading...</p>;
  }
 */
/*   if (!session) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 border rounded-md shadow-md">
        <p>You are not signed in.</p>
        <Link href="/auth/signin" className="text-blue-500 underline">
          Sign In
        </Link>{' '}
        or{' '}
        <Link href="/auth/signup" className="text-blue-500 underline">
          Sign Up
        </Link>
      </div>
    );
  } */

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Welcome to Next.js 15 Auth App</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Use the header to sign in or sign up.</p>
      </CardContent>
      </Card>
  );
}
