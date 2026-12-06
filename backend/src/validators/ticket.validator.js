const z = require("zod");

const createTicketSchema = z.object({
  title: z.string().trim().min(3, "Title must contain at least 3 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must contain at least 10 characters"),

  priority: z.enum(["low", "medium", "high"]),
});

const updateTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .optional(),

  description: z
    .string()
    .trim()
    .min(10, "Description must contain at least 10 characters")
    .optional(),

  priority: z.enum(["low", "medium", "high"]).optional(),
});

const updateTicketStatusSchema = z.object({
  status: z.enum(["open", "in-progress", "resolved"]),
});

module.exports = {
  createTicketSchema,
  updateTicketSchema,
  updateTicketStatusSchema,
};
