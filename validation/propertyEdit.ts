import { z } from "zod";

export const propertySchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .min(3, "Title must be at least 3 characters"),

  description: z
    .string({ error: "Description is required" })
    .min(10, "Description must be at least 10 characters"),

  price: z.coerce.number().min(1, "Price is required"),

  area: z.coerce.number().min(1, "Area is required"),
  city: z.string({ error: "City is required" }).min(1, "City is required"),

  address: z
    .string({ error: "Address is required" })
    .min(1, "Address is required"),

  bedrooms: z.coerce.number().min(1, "Bedrooms is required"),
  bathrooms: z.coerce.number().min(1, "Bathrooms is required"),
  yearBuilt: z.coerce.number().min(1, "Year built is required"),
  purpose: z
    .string({ error: "Purpose is required" })
    .min(1, "Purpose is required"),

  status: z
    .string({ error: "Status is required" })
    .min(1, "Status is required"),
  category: z.string(),

 location: z.object({
    lat: z.coerce.number().min(1, "lat is required"),
    lng: z.coerce.number().min(1, "lng is required"),
  }),
});

export type PropertyFormValues = z.input<typeof propertySchema>;
