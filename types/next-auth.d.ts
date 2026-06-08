import type { RoleName } from "@prisma/client";
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session { user: { id: string; role: RoleName; businessId?: string | null; businessName?: string | null; name?: string | null; email?: string | null; image?: string | null } }
  interface User { role?: RoleName; businessId?: string | null; businessName?: string | null }
}

declare module "next-auth/jwt" {
  interface JWT { role?: RoleName; businessId?: string | null; businessName?: string | null }
}
