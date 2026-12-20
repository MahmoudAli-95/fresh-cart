import * as z from "zod";

enum Paymentmethod {
  CASH = "cash",
  CARD = "card",
}

export const defaultValues: AddressPayloadType = {
  details: "",
  city: "",
  postalCode: "",
  phone: "",
  paymentMethod: Paymentmethod.CASH,
};

export const addressSchema = z.object({
  details: z
    .string()
    .nonempty({ error: "Name is required" })
    .min(3, { error: "Name must be at least 3 characters" })
    .max(50, { error: "Name must be at most 50 characters" }),
  city: z
    .string()
    .nonempty({ error: "Name is required" })
    .min(3, { error: "Name must be at least 3 characters" })
    .max(20, { error: "Name must be at most 20 characters" }),
  postalCode: z
    .string()
    .nonempty({ error: "Name is required" })
    .min(3, { error: "Name must be at least 3 characters" })
    .max(15, { error: "Name must be at most 15 characters" }),
  paymentMethod: z.enum(["cash", "card"], { error: "PaymentMethod required" }),
  phone: z
    .string()
    .nonempty({ error: "Phone number is required" })
    .regex(/^(002|\+2)?01[0125][0-9]{8}$/, {
      error: "Invalid Egyptian phone number",
    }),
});

export type AddressPayloadType = z.infer<typeof addressSchema>;
