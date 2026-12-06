const z = require("zod");

const signupSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(3, "Name must contain at least 3 characters"),

  lastName: z.string().trim().optional(),

  email: z.email("Invalid email address").trim(),
  password: z.string().min(6, "Password must contain at least 6 characters"),
});

const loginSchema = z.object({
  email: z.email("Invalid email address").trim(),
  password: z.string().min(6, "Password must contain at least 6 characters"),
});

module.exports = { signupSchema, loginSchema };
