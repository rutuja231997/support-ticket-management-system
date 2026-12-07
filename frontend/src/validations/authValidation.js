import { z } from "zod";

export const signupSchema = z
  .object({
    firstName: z.string().trim().min(3, "First name is required"),

    lastName: z.string().trim().optional(),

    email: z
      .email("Please enter a valid email address")
      .trim()
      .min(1, "Email address is required"),

    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
