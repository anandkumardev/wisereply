import { z } from "zod";

export const generateSchema = z.object({
  input: z.string().min(5, "Input is too short"),
  tone: z.string().min(1),
  intent: z.string().min(1),
  mode: z.enum(["email", "text"]),
  language: z.enum(["English", "Multilingual"]).default("English"),
});

export type GenerateInput = z.infer<typeof generateSchema>;