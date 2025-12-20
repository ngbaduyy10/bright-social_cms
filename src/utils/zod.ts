import { z } from "zod";
import { Gender } from "@/types";

export const loginFormSchema = z.object({
  email: z.email("Invalid email format"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters long"),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;

export const createAdminSchema = z.object({
  email: z
    .union([z.string().email("Invalid email format"), z.literal("")])
    .optional(),
  username: z
    .string()
    .nonempty("Username is required")
    .min(3, "Username must be at least 3 characters long")
    .max(30, "Username must be at most 30 characters long")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  first_name: z
    .union([
      z
        .string()
        .min(2, "First Name must be at least 2 characters long")
        .max(20, "First Name must be at most 20 characters long")
        .regex(/^[a-zA-Z]+$/, "First Name can only contain letters"),
      z.literal(""),
    ])
    .optional(),
  last_name: z
    .union([
      z
        .string()
        .min(2, "Last Name must be at least 2 characters long")
        .max(20, "Last Name must be at most 20 characters long")
        .regex(/^[a-zA-Z]+$/, "Last Name can only contain letters"),
      z.literal(""),
    ])
    .optional(),
  gender: z.union([z.enum(Object.values(Gender) as [string, ...string[]]), z.literal("")]).optional(),
});

export type CreateAdminFormData = z.infer<typeof createAdminSchema>;