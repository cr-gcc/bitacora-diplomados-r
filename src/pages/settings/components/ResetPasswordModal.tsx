import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import axios from "axios";

interface Props {
    open: boolean;
    user_id: number;
    saving: boolean;
    onOpenChange: (open: boolean) => void;
    onReset: (id: number) => Promise<void>;
}

export function ResetPasswordModal({ open, user_id, saving, onOpenChange, onReset }: Props) {
    const [serverError, setServerError] = useState<string | null>(null);

    const handleSubmit = async () => {
        setServerError(null);
        if (saving) return;
        try {
            await onReset(user_id);
            onOpenChange(false);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setServerError(error.response?.data.message || "Error al restablecer la contraseña");
            } else {
                setServerError("Error al restablecer la contraseña");
            }
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="w-full sm:w-1/4 px-4 py-3 gap-y-1" showCloseButton={false} >
                <DialogHeader>
                    <DialogTitle className="text-xl text-navy">
                        Restablecer contraseña
                    </DialogTitle>
                </DialogHeader>
                <div className="no-scrollbar max-h-[50vh] overflow-y-auto mb-2">
                    <p>¿Deseas restablecer la contraseña de este usuario?</p>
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
                        {saving ? "Restableciendo..." : "Restablecer"}
                    </Button>
                    <DialogClose render={
                        <Button
                            size="xs"
                            variant="outline"
                            disabled={saving}
                            className="bg-navy text-xs text-white hover:bg-navyh hover:text-white cursor-pointer"
                        >
                            Cancelar
                        </Button>}
                    />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}