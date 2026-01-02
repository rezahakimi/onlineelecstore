"use client";

import { useState } from "react";
import { Role, Permission, RolePermission } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { MultiSelectPermissions } from "./roles-permission-select";
import { Input } from "@/components/ui/input";

type RoleWithRelations = Role & {
  permissions: (RolePermission & { permission: Permission })[];
};

type Props = {
  roles: RoleWithRelations[];
  permissions: Permission[];
};

export function RolesList({ roles: initialRoles, permissions }: Props) {
  const [roles, setRoles] = useState(initialRoles);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const createRole = async () => {
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, description: newDesc }),
      });
      if (!res.ok) {
        toast("Failed to create role");
        return;
      }
      const data = await res.json();
      setRoles((prev) => [...prev, { ...data.role, permissions: [] }]);
      setNewName("");
      setNewDesc("");
      toast("Role created");
    } finally {
      setCreating(false);
    }
  };

  const updatePermissions = async (roleId: string, ids: string[]) => {
    const res = await fetch(`/api/admin/roles/${roleId}/permissions`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ permissionIds: ids }),
    });
    if (!res.ok) {
      toast("Failed to update permissions");
      return;
    }
    setRoles((prev) =>
      prev.map((r) =>
        r.id === roleId
          ? {
              ...r,
              permissions: permissions
                .filter((p) => ids.includes(p.id))
                .map((perm) => ({
                  roleId: r.id, 
                  permissionId: perm.id,
                  createdAt: perm.createdAt,
                  permission: perm,
                })),
            }
          : r
      )
    );
    toast("Permissions updated");
  };

  const deleteRole = async (roleId: string) => {
    const res = await fetch(`/api/admin/roles/${roleId}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      toast("Failed to delete role");
      return;
    }
    setRoles((prev) => prev.filter((r) => r.id !== roleId));
    toast("Role deleted");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Roles</h1>

      <div className="flex gap-2 items-center">
        <Input
          placeholder="Role name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="max-w-xs"
        />
        <Input
          placeholder="Description"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
          className="max-w-md"
        />
        <Button onClick={createRole} disabled={creating}>
          Add role
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Permissions</TableHead>
            <TableHead className="w-[140px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {roles.map((role) => {
            const selected = role.permissions.map((rp) => rp.permission.id);
            return (
              <TableRow key={role.id}>
                <TableCell>{role.name}</TableCell>
                <TableCell>{role.description}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {role.permissions.map((rp) => (
                      <Badge key={rp.permission.id}>{rp.permission.name}</Badge>
                    ))}
                  </div>
                  <MultiSelectPermissions
                    permissions={permissions}
                    value={selected}
                    onChange={(ids) => updatePermissions(role.id, ids)}
                  />
                </TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteRole(role.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
