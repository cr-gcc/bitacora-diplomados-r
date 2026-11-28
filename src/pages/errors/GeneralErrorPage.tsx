import { useNavigate } from "react-router";
import { FileQuestion, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/auth/hooks/useAuth";
import { LoadingScreen } from "@/components/layouts/components/loading/LoadingScreen";

export default function GeneralErrorPage() {
    const { isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();

    if (isLoading) {
        return <LoadingScreen />;
    }

    const targetPath = isAuthenticated ? "/" : "/login";
    const buttonLabel = isAuthenticated ? "Volver al Dashboard" : "Ir a iniciar sesión";

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-6">
            <div className="max-w-md w-full bg-white rounded-xl border border-gray-200 p-8 shadow-xs text-center flex flex-col items-center gap-y-4">
                <div className="size-14 rounded-full bg-navy/10 text-navy flex items-center justify-center">
                    <FileQuestion className="size-7" />
                </div>
                <div className="flex flex-col gap-y-1">
                    <span className="text-sm font-bold tracking-widest uppercase text-gold">
                        Error 404
                    </span>
                    <h1 className="text-3xl font-bold text-navy tracking-tight">
                        Página no encontrada
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        La ruta que intentas visitar no existe o fue movida.
                    </p>
                </div>
                <Button
                    size="sm"
                    onClick={() => navigate(targetPath, { replace: true })}
                    className="mt-2 bg-navy text-xs text-white hover:bg-navyh hover:text-white cursor-pointer flex items-center gap-x-2"
                >
                    <ArrowLeft className="size-4" />
                    {buttonLabel}
                </Button>
            </div>
        </div>
    );
}
