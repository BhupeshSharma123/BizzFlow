import { z } from "zod";
export const signInSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
export const signUpSchema = z.object({ name: z.string().min(2), businessName: z.string().min(2), email: z.string().email(), password: z.string().min(8, "Use at least 8 characters") });
