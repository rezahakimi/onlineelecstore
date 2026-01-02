import Link from "next/link";

export default function NotAuthorizedPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-4">
      <h1 className="text-2xl font-semibold">Not authorized</h1>
      <p className="text-muted-foreground">
        You don&apos;t have permission to access this page.
      </p>
      <Link
        href="/auth/signin"
        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Go to login page
      </Link>
    </div>
  );
}
