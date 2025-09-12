import { z } from "zod";

const schema = z.object({
  VITE_API_URL: z.string().url(),
  VITE_FEATURE_FLAG_EXAMPLE: z.string().transform((v) => v === "true")
});

export const env = schema.parse(import.meta.env);
