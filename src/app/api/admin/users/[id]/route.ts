import { NextResponse } from 'next/server';
import {container} from '@/lib/di/container';
import { UserService } from '@/lib/services/user.service';
import { requirePermission } from '@/lib/auth/require-permission';

export async function GET() {
        await requirePermission("user:read");
  const userService = container.resolve(UserService);
  const users = await userService.list();
  return NextResponse.json(users);
}

export async function POST(request: Request) {
        await requirePermission("user:write");
  const userService = container.resolve(UserService);
  const data = await request.json();
  const user = await userService.insert(data);
  return NextResponse.json(user);
}

export async function DELETE(request: Request) {
        await requirePermission("user:write");
  const userService = container.resolve(UserService);
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
  await userService.delete(id);
  return NextResponse.json({ success: true });
}