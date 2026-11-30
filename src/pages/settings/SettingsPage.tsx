import { useState } from "react";
import { UserTable } from "@/pages/settings/components/UserTable";
import { ProgressBar } from "@/components/layouts/components/loading/ProgressBar";
import { useUsers } from "@/pages/settings/hooks/useUsers";

export function SettingsPage() {
    const [openAdd, setOpenAdd] = useState(false);
    const {
        users,
        loading,
        refreshing,
        saving,
        error,
        refreshError,
        refetch,
        createUser,
        updateUser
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
                            <UserTable users={users} />
                        )
                    }
                </div>
            </section>
        </div>
    );
}