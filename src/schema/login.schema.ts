import * as z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty({ error: "Email is required" })
    .pipe(z.email({ error: "Invalid Email" })),
  password: z
    .string()
    .nonempty({ error: "Password is required" })
    .min(6, { error: "Password must be at least 6 characters" }),
});

export type LoginPayloadType = z.infer<typeof loginSchema>;

export const loginDefaultValues: LoginPayloadType = {
  email: "",
  password: "",
};
