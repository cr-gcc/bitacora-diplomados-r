import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useUserForm } from "../hooks/useUserForm";
import type { User, CreateUserPayload, UpdateUserPayload } from "../types/user.types";
import axios from "axios";

interface Props {
    open: boolean;
    user?: User;
    saving: boolean;
    onOpenChange: (open: boolean) => void;
    onCreate: (data: CreateUserPayload) => Promise<User>;
    onUpdate: (id: number, data: UpdateUserPayload) => Promise<User>;
}

export function UserModal({ open, user, saving, onOpenChange, onCreate, onUpdate }: Props) {
    const isEditMode = Boolean(user);

    const { form, errors, updateField, validateForm } = useUserForm(user);
    const [serverError, setServerError] = useState<string | null>(null);

    const handleClose = (nextOpen: boolean) => {
        if (!nextOpen && saving) return;
        onOpenChange(nextOpen);
    };

    const handleSave = async () => {
        if (saving) return;
        const validatedData = validateForm();
        if (!validatedData) return;

        setServerError(null);
        try {
            if (user) {
                await onUpdate(user.id, validatedData);
            } else {
                await onCreate(validatedData);
            }
            onOpenChange(false);
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 422) {
                setServerError("Verifica los datos. Algún campo es inválido o ya está registrado.");
                return;
            }
            setServerError(
                isEditMode
                    ? "No fue posible actualizar al usuario."
                    : "No fue posible registrar al usuario."
            );
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="w-full sm:w-1/4 px-4 py-3 gap-y-1" showCloseButton={false}>
                <DialogHeader>
                    <DialogTitle className="text-xl px-1 text-navy">
                        {isEditMode ? "Editar usuario" : "Agregar usuario"}
                    </DialogTitle>
                </DialogHeader>
                <div className="no-scrollbar max-h-[90vh] overflow-y-auto px-1 mb-2">
                    <div className="flex flex-col gap-2 w-full">
                        <div className="w-full">
                            <Label htmlFor="nombre" className="text-sm text-gray-500 font-medium">Nombre</Label>
                            <Input
                                id="nombre"
                                type="text"
                                className="text-xs h-7 border-gray-300"
                                value={form.name}
                                onChange={(e) => updateField("name", e.target.value)}
                            />
                            {errors.name && (
                                <p className="text-red-500 text-xs">{errors.name}</p>
                            )}
                        </div>
                        <div className="w-full">
                            <Label htmlFor="email" className="text-sm text-gray-500 font-medium">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                className="text-xs h-7 border-gray-300"
                                value={form.email}
                                onChange={(e) => updateField("email", e.target.value)}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs">{errors.email}</p>
                            )}
                        </div>
                        <div className="w-full">
                            <Label htmlFor="is_active" className="text-sm text-gray-500 font-medium">Activo</Label>
                            <Switch
                                id="is_active"
                                checked={form.is_active}
                                onCheckedChange={(checked) => updateField("is_active", checked)}
                            />
                        </div>
                    </div>
                    {serverError && (
                        <p className="text-red-500 text-xs mt-2">{serverError}</p>
                    )}
                </div>
                <DialogFooter className="w-full gap-x-1">
                    <Button
                        size="xs"
                        disabled={saving}
                        className="bg-navy text-xs text-white hover:bg-navyh hover:text-white cursor-pointer"
                        onClick={handleSave}
                    >
                        {saving ? "Guardando..." : isEditMode ? "Actualizar" : "Guardar"}
                    </Button>
                    <DialogClose render={
                        <Button
                            size="xs"
                            variant="outline"
                            disabled={saving}
                            className="bg-navy text-xs text-white hover:bg-navyh hover:text-white cursor-pointer"
                        >
                            Salir
                        </Button>
                    } />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
