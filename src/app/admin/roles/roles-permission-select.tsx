"use client";

import { Permission } from "@prisma/client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";

type Props = {
  permissions: Permission[];
  value: string[];
  onChange: (ids: string[]) => void;
};

export function MultiSelectPermissions({ permissions, value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  const toggle = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((x) => x !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Edit permissions
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 space-y-2">
        {permissions.map((p) => (
          <label
            key={p.id}
            className="flex items-center gap-2 text-sm cursor-pointer"
          >
            <Checkbox
              checked={value.includes(p.id)}
              onCheckedChange={() => toggle(p.id)}
            />
            <span>{p.name}</span>
          </label>
        ))}
      </PopoverContent>
    </Popover>
  );
}
