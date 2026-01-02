"use client";

import { useState } from "react";
import { User, Role, UserRole } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { MultiSelectRoles } from "./user-role-select";
import { useAuth } from "@/contexts/AuthContext";

type UserWithRoles = User & {
  roles: (UserRole & { role: Role })[];
};

type Props = {
  users: UserWithRoles[];
  roles: Role[];
};

export function UserList({ users: initialUsers, roles }: Props) {
  const { user } = useAuth();
  const canWrite = user?.permissions.includes("user:write");
  const [users, setUsers] = useState(initialUsers);

  const handleRolesChange = async (userId: string, roleIds: string[]) => {
    const res = await fetch(`/api/admin/users/${userId}/roles`, {
      method: "PUT",
      body: JSON.stringify({ roleIds }),
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      toast("Failed to update roles");
      return;
    }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              roles: roles
                .filter((r) => roleIds.includes(r.id))
                .map((r) => ({
                  userId: u.id,
                  roleId: r.id,
                  assignedAt: r.createdAt,
                  role: r,
                })),
            }
          : u
      )
    );
    toast("Roles updated");
  };

  const handleDelete = async (userId: string) => {
    const res = await fetch(`/api/admin/users/${userId}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast("Failed to delete user");
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    toast("User deleted");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Users</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Email</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Roles</TableHead>
            <TableHead className="w-[140px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1 mb-2">
                  {user.roles.map((ur) => (
                    <Badge key={ur.role.id}>{ur.role.name}</Badge>
                  ))}
                </div>
                <MultiSelectRoles
                  value={user.roles.map((ur) => ur.role.id)}
                  roles={roles}
                  onChange={(ids) => handleRolesChange(user.id, ids)}
                />
              </TableCell>
              <TableCell>
                {canWrite && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
