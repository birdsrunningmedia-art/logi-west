import { z } from "zod";

export const GetAQuoteFormSchema = z.object({
  projectType: z
    .enum([
      "local-delivery",
      "interstate-shipping",
      "international-freight",
      "warehousing",
      "last-mile-delivery",
      "bulk-cargo",
      "container-shipping",
      "special-cargo",
      "other",
    ])
    .default("local-delivery"),
  projectDetails: z.string().default(""),
});

export type GetAQuoteFormType = z.infer<typeof GetAQuoteFormSchema>;

export const SendAMessageFormSchema = z.object({
  fullName: z.string().default(""),
  email: z.string().email(),
  message: z.string().default(""),
});

export type SendAMessageFormType = z.infer<typeof SendAMessageFormSchema>;

export const quickQuoteResponseFormSchema = z.object({
  fullName: z.string().default(""),
  email: z.string().email(),
  phoneNumber: z.string().default("+234..."),
  servicesRequired: z
    .enum([
      "local-delivery",
      "interstate-shipping",
      "international-freight",
      "warehousing",
      "last-mile-delivery",
      "bulk-cargo",
      "container-shipping",
      "special-cargo",
      "other",
    ])
    .default("local-delivery"),
  projectDetails: z.string().default(""),
});

export type quickQuoteResponseFormType = z.infer<
  typeof quickQuoteResponseFormSchema
>;
