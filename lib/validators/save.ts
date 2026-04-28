import { z } from "zod";

export const saveSchema = z.object({
  generated_text: z.string().min(5),
  tone: z.string(),
  intent: z.string(),
  mode: z.enum(["email", "text"]),
});

export type SaveInput = z.infer<typeof saveSchema>;