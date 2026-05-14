import z from "zod";

export const updateUserSchema = z.object({
    id: z.string().cuid("ID user tidak valid"),
    name: z.string().min(2, "Nama min 2 karakter"),
    password: 
    z.string()
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || v.length >= 8, "Password min 8 karakter")
});

export type updateUserInput = z.infer<typeof updateUserSchema>;