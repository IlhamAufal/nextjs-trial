import z from "zod";

export const createUserSchema = z.object({
    name: z.string().min(2, "Nama minimal 2 karakter"),
    email: z.string().email("email tidak valid"),
    password: z.string().trim().min(8, "Password min 8 karakter"),
});

export type createUserInput = z.infer<typeof createUserSchema>;