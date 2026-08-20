import { z } from "zod";

export const emailSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address")
});

export const personalSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters"),
  age: z.string().trim().min(1, "Age is required").regex(/^\d+$/, "Age must contain numbers only")
    .refine(v => Number(v) >= 18, "You must be 18 or older").refine(v => Number(v) <= 100, "Enter a valid age"),
  phone: z.string().trim().regex(/^\d{10}$/, "Enter a valid 10-digit phone number"),
  pronouns: z.string().trim().min(1, "Please select your pronouns"),
  bio: z.string().trim().max(200, "Bio cannot exceed 200 characters").optional()
});

export const additionalSchema = z.object({
  state: z.string().trim().min(1, "Please select a state"),
  city: z.string().trim().min(1, "Please select a city")
});
