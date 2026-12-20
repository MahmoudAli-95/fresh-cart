import * as z from "zod";

export const defaultValues: RegisterPayloadType = {
  name: "",
  email: "",
  password: "",
  rePassword: "",
  phone: "",
};

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty({ error: "Name is required" })
      .min(3, { error: "Name must be at least 3 characters" })
      .max(15, { error: "Name must be at most 15 characters" }),
    email: z
      .string()
      .nonempty({ error: "Email is required" })
      .pipe(z.email({ error: "Invalid Email" })),
    password: z
      .string()
      .nonempty({ error: "Password is required" })
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        {
          error:
            "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
        },
      ),
    rePassword: z.string().nonempty({ error: "Confirm password is required" }),
    phone: z
      .string()
      .nonempty({ error: "Phone number is required" })
      .regex(/^(002|\+2)?01[0125][0-9]{8}$/, {
        error: "Invalid Egyptian phone number",
      }),
  })
  .refine((data) => data.password === data.rePassword, {
    error: "Passwords do not match",
    path: ["rePassword"],
  });

export type RegisterPayloadType = z.infer<typeof registerSchema>;
