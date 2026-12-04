import { z } from "zod";

export const inquiryTypes = [
  "Hiring — AI Forward Deployed Engineer role",
  "AI opportunity assessment",
  "Proof of concept",
  "Custom AI application",
  "Agentic workflow automation",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  type: z.enum(inquiryTypes, { errorMap: () => ({ message: "Please choose what this is about." }) }),
  message: z
    .string()
    .trim()
    .min(20, "Please share a little more detail (at least 20 characters).")
    .max(4000, "Please keep the message under 4,000 characters."),
  // Honeypot — real visitors never see or fill this field.
  website: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
