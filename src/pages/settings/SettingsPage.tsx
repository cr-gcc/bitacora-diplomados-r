import { UserTable } from "@/pages/settings/components/UserTable";
import { ProgressBar } from "@/components/layouts/components/loading/ProgressBar";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useUsers } from "@/pages/settings/hooks/useUsers";

export function SettingsPage() {
    const {
        users,
        loading,
        refreshing,
        saving,
        error,
        refreshError,
        refetch,
        createUser,
        updateUser,
        passwordUser
    } = useUsers();

    return (
        <div id="settings" className="flex flex-col gap-y-4 pb-12">
            <div>
                <h1 className="text-5xl text-navy tracking-tight">
                    Ajustes
                </h1>
                <p className="text-gray-500 mt-2 text-sm">
                    Administra la configuración de la plataforma.
                </p>
            </div>
            {refreshError && (
                <Alert className="w-full border-none bg-amber-50 text-amber-900 flex items-center justify-between gap-2">
                    <AlertTitle className="text-sm">{refreshError}</AlertTitle>
                    <Button
                        size="xs"
                        variant="outline"
                        disabled={refreshing}
                        onClick={() => void refetch()}
                        className="text-xs border-amber-300 text-amber-900 hover:bg-amber-100 cursor-pointer"
                    >
                        {refreshing ? "Actualizando..." : "Reintentar"}
                    </Button>
                </Alert>
            )}
            <section className="flex flex-col gap-4">
                <div className="bg-white w-full rounded-lg px-2 pb-1 pt-0.5">
                    {
                        loading ? (
                            <ProgressBar />
                        ) : error ? (
                            <p role="alert" className="text-sm text-red-600">
                                {error}
                            </p>
                        ) : users.length === 0 ? (
                            <p role="alert" className="text-center py-3 text-sm text-gray-500">
                                No hay usuarios registrados.
                            </p>
                        ) : (
                            <UserTable
                                users={users}
                                saving={saving}
                                onCreate={createUser}
                                onUpdate={updateUser}
                                onReset={passwordUser}
                            />
                        )
                    }
                </div>
            </section>
        </div>
    );
}
