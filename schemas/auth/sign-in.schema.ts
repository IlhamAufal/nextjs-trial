import z from "zod";

export const signInScema = z.object({
    email: z.string().trim().email("Email tidak valid"),
    password: z.string().min(8, "password minimal 8 karakter"),
});

export type signInInput = z.infer<typeof signInScema>;