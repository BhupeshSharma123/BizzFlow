"use server";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";
import { signInSchema, signUpSchema } from "@/lib/validators/auth";

export async function login(_: unknown, formData: FormData) {
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  try { await signIn("credentials", { ...parsed.data, redirectTo: "/dashboard" }); return { ok: true }; }
  catch (e) { if (e instanceof AuthError) return { error: "Invalid email or password" }; throw e; }
}

export async function register(_: unknown, formData: FormData) {
  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const { name, businessName, email, password } = parsed.data;
  const exists = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (exists) return { error: "An account with this email already exists." };
  const ownerRole = await prisma.role.upsert({ where: { name: "OWNER" }, update: {}, create: { name: "OWNER", description: "Full access", permissions: JSON.stringify(["*"]) } });
  let slug = slugify(businessName); let i = 1; while (await prisma.business.findUnique({ where: { slug } })) slug = `${slugify(businessName)}-${i++}`;
  const business = await prisma.business.create({ data: { name: businessName, slug } });
  await prisma.user.create({ data: { name, email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 12), roleId: ownerRole.id, businessId: business.id, emailVerified: new Date() } });
  await prisma.auditLog.create({ data: { businessId: business.id, action: "business.created", entity: "Business", entityId: business.id } });
  await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  return { ok: true };
}

export async function logout() { await signOut({ redirectTo: "/" }); }
