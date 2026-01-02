import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Admin Dashboard</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button asChild variant="outline">
          <Link href="/admin/users">Manage Users</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/roles">Manage Roles</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/permissions">Manage Permissions</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/sessions">Manage Sessions</Link>
        </Button>
      </CardContent>
    </Card>
  );
}