import { z } from "zod";

export const userSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "El nombre es obligatorio")
        .max(100, "El nombre no puede superar 100 caracteres"),
    email: z
        .string()
        .trim()
        .min(1, "El correo es obligatorio")
        .email("Introduce un correo válido"),
    is_active: z.boolean(),
});

export type UserForm = z.infer<typeof userSchema>;
