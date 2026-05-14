import z from "zod";

export const signUpSchema = z.object({
    name: z.string().min(2, "Nama minimal 2 karakter"),
    email: z.string().trim().email("Email tidak valid"),
    password: z.string().min(8, "Password minimal 8 karakter"),
    termsAccepted: z.literal(true, {
        error: "Kamu harus menyetujui Terms & Privacy Policy",
    }),
});

export type SignUpInput = z.infer<typeof signUpSchema>;