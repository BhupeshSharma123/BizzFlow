import type { RoleName } from "@prisma/client";

export const permissions = {
  OWNER: ["*"] as const,
  MANAGER: ["dashboard:read", "customers:*", "products:*", "invoices:*", "expenses:*", "employees:read", "analytics:read", "settings:read"],
  EMPLOYEE: ["dashboard:read", "customers:read", "products:read", "invoices:read", "expenses:create", "analytics:read"]
} satisfies Record<RoleName, readonly string[]>;

export function can(role: RoleName | string | undefined, permission: string) {
  if (!role) return false;
  const list = permissions[role as RoleName] || [];
  const [resource] = permission.split(":");
  return list.includes("*" as never) || list.includes(permission as never) || list.includes(`${resource}:*` as never);
}

export function assertCan(role: RoleName | string | undefined, permission: string) {
  if (!can(role, permission)) throw new Error("You do not have permission to perform this action.");
}
