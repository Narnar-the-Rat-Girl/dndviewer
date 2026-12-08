// Schema made by Camille
// finished 2026-12-07
// Sign up schema

import { z } from "zod";
 
//Sign Up Form 
export const signupSchema = z.object({
  email: z.string().trim().min(1, "You must input your email").email({ error: "You must input a valid email" }),
  password: z.string().min(8, { error: "Your password must be 8 to 64 characters" }).max(64, { error: "Your password must be 8 to 64 characters" } ),
  confirmPassword: z.string().min(1, "Please confirm your password"),
})
.refine((data) => data.password === data.confirmPassword, {
  message:"Passwords don't match",
  path: ["confirmPassword"]
})
;
 
export type SignupInput = z.infer<typeof signupSchema>;