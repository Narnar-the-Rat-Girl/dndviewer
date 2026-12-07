import { z } from "zod";
 
export const loginSchema = z.object({
  email: z.string().trim().min(1, "You must input your email").email({ error: "You must input a valid email" }),
  password: z.string().min(1, { error: "You must input your password" }),
});
 
export type LoginInput = z.infer<typeof loginSchema>;