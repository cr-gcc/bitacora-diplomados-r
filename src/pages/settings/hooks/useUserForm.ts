import { useState } from "react";
import type { User } from "../types/user.types";
import { userSchema, type UserForm } from "../schemas/user.schema";

type FormErrors = Partial<Record<keyof UserForm, string>>;

export function useUserForm(user?: User) {
    const [form, setForm] = useState<UserForm>({
        name: user?.name ?? "",
        email: user?.email ?? "",
        is_active: user?.is_active ?? true,
    });
    const [errors, setErrors] = useState<FormErrors>({});

    const updateField = <K extends keyof UserForm>(
        field: K,
        value: UserForm[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
        setErrors((prev) => ({
            ...prev,
            [field]: undefined,
        }));
    };

    const validateForm = (): UserForm | null => {
        const result = userSchema.safeParse(form);
        if (!result.success) {
            const fieldErrors: FormErrors = {};
            for (const issue of result.error.issues) {
                const field = issue.path[0] as keyof UserForm;
                if (!fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            }
            setErrors(fieldErrors);
            return null;
        }
        setErrors({});
        return result.data;
    };

    return {
        form,
        errors,
        updateField,
        validateForm,
    };
}
