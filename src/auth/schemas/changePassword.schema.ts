import { z } from "zod";

export const changePasswordSchema = z
    .object({
        password: z
            .string()
            .min(8, "La contraseña debe tener al menos 8 caracteres")
            .regex(
                /^[A-Za-z0-9!¡$%&¿?@#]+$/u,
                "Solo se permiten letras, números y los símbolos !¡$%&¿?@"
            ),
        password_confirmation: z
            .string()
            .min(1, "Confirma tu nueva contraseña"),
    })
    .refine((data) => data.password === data.password_confirmation, {
        message: "Las contraseñas no coinciden",
        path: ["password_confirmation"],
    });

export type ChangePasswordForm = z.infer<typeof changePasswordSchema>;
