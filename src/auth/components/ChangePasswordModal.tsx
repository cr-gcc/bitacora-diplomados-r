import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/auth/hooks/useAuth";
import {
    changePasswordSchema,
    type ChangePasswordForm,
} from "@/auth/schemas/changePassword.schema";

type FormErrors = Partial<Record<keyof ChangePasswordForm, string>>;

interface Props {
    open: boolean;
}

export function ChangePasswordModal({ open }: Props) {
    const { changePassword, logout } = useAuth();
    const [form, setForm] = useState<ChangePasswordForm>({
        password: "",
        password_confirmation: "",
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [serverError, setServerError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    const updateField = <K extends keyof ChangePasswordForm>(
        field: K,
        value: ChangePasswordForm[K]
    ) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

    const handleSubmit = async () => {
        if (saving) return;

        const result = changePasswordSchema.safeParse(form);
        if (!result.success) {
            const fieldErrors: FormErrors = {};
            for (const issue of result.error.issues) {
                const field = issue.path[0] as keyof ChangePasswordForm;
                if (!fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            }
            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        setServerError(null);
        setSaving(true);
        try {
            await changePassword(result.data);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setServerError(
                    error.response?.data?.message ||
                    "No fue posible actualizar la contraseña."
                );
            } else {
                setServerError("No fue posible actualizar la contraseña.");
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dialog open={open} closeOnEscape={false} closeOnOutsideClick={false}>
            <DialogContent
                className="w-full sm:w-1/4 px-4 py-3 gap-y-2"
                showCloseButton={false}
            >
                <DialogHeader>
                    <DialogTitle className="text-xl text-navy">
                        Cambiar contraseña
                    </DialogTitle>
                    <DialogDescription className="text-xs text-gray-500">
                        Por seguridad, debes establecer una nueva contraseña para continuar.
                    </DialogDescription>
                </DialogHeader>
                <div className="no-scrollbar max-h-[50vh] overflow-y-auto flex flex-col gap-y-2 mb-2">
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="new-password" className="text-xs text-gray-500 font-medium">
                            Nueva contraseña
                        </Label>
                        <Input
                            id="new-password"
                            type="password"
                            className="text-xs h-7 border-gray-300"
                            value={form.password}
                            onChange={(e) => updateField("password", e.target.value)}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-xs">{errors.password}</p>
                        )}
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="confirm-password" className="text-xs text-gray-500 font-medium">
                            Confirmar contraseña
                        </Label>
                        <Input
                            id="confirm-password"
                            type="password"
                            className="text-xs h-7 border-gray-300"
                            value={form.password_confirmation}
                            onChange={(e) => updateField("password_confirmation", e.target.value)}
                        />
                        {errors.password_confirmation && (
                            <p className="text-red-500 text-xs">{errors.password_confirmation}</p>
                        )}
                    </div>
                    {serverError && (
                        <span className="text-red-500 text-xs">{serverError}</span>
                    )}
                </div>
                <DialogFooter className="w-full gap-x-1">
                    <Button
                        size="xs"
                        disabled={saving}
                        className="bg-navy text-xs text-white hover:bg-navyh hover:text-white cursor-pointer"
                        onClick={handleSubmit}
                    >
                        {saving ? "Guardando..." : "Guardar"}
                    </Button>
                    <Button
                        size="xs"
                        variant="outline"
                        disabled={saving}
                        className="bg-navy text-xs text-white hover:bg-navyh hover:text-white cursor-pointer"
                        onClick={() => void logout()}
                    >
                        Cerrar sesión
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
