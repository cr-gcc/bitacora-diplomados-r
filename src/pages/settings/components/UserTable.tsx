import { useState } from "react";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserModal } from "@/pages/settings/components/UserModal";
import { ResetPasswordModal } from "@/pages/settings/components/ResetPasswordModal";
import type * as UserTypes from "@/pages/settings/types/user.types";

interface UserTableProps {
    users: UserTypes.User[];
    saving: boolean;
    onCreate: (data: UserTypes.CreateUserPayload) => Promise<UserTypes.User>;
    onUpdate: (id: number, data: UserTypes.UpdateUserPayload) => Promise<UserTypes.User>;
    onReset: (id: number) => Promise<void>;
}

export function UserTable({ users, saving, onCreate, onUpdate, onReset }: UserTableProps) {
    const [userModalState, setUserModalState] = useState<UserTypes.UserModalState>(null);
    const [passwordModalState, setPasswordModalState] = useState<number | null>(null);

    return (
        <>
            <Table>
                <TableCaption className="caption-top mt-0">
                    <div className="flex justify-between items-center">
                        <h2 className="text-4xl">Usuarios</h2>
                        <Button
                            size="xs"
                            onClick={() => setUserModalState({ mode: "create" })}
                            className="bg-gold text-xs text-white hover:bg-gold/90 hover:text-white cursor-pointer"
                        >
                            Agregar usuario
                        </Button>
                    </div>
                </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-xs text-gray-500 font-medium">#</TableHead>
                        <TableHead className="text-xs text-gray-500 font-medium">Nombre</TableHead>
                        <TableHead className="text-xs text-gray-500 font-medium">Email</TableHead>
                        <TableHead className="text-xs text-gray-500 font-medium">Roles</TableHead>
                        <TableHead className="text-xs text-gray-500 font-medium">Permisos</TableHead>
                        <TableHead className="text-xs text-gray-500 font-medium">Estatus</TableHead>
                        <TableHead className="text-xs text-gray-500 font-medium text-center">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody className="text-xs text-gray-800">
                    {users.map((user, index) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium">{index + 1}</TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>---</TableCell>
                            <TableCell>---</TableCell>
                            <TableCell>
                                <Badge
                                    variant="outline"
                                    className={`text-xs border-none font-semibold ${user.is_active === true
                                        ? "bg-emerald-100 text-emerald-800"
                                        : "bg-red-100 text-red-800"
                                        }`}
                                >
                                    {user.is_active === true ? "Activo" : "Inactivo"}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col gap-y-1">
                                    <Button
                                        size="xs"
                                        variant="link"
                                        onClick={() => setUserModalState({ mode: "edit", user })}
                                        className="text-xs text-navy font-semibold cursor-pointer hover:no-underline p-0"
                                    >
                                        Editar
                                    </Button>
                                    <Button
                                        size="xs"
                                        variant="link"
                                        onClick={() => setPasswordModalState(user.id)}
                                        className="text-xs text-navy font-semibold cursor-pointer hover:no-underline p-0"
                                    >
                                        Reset password
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            {userModalState && (
                <UserModal
                    open={true}
                    user={userModalState.mode === "edit" ? userModalState.user : undefined}
                    saving={saving}
                    onCreate={onCreate}
                    onUpdate={onUpdate}
                    onOpenChange={(open) => !open && setUserModalState(null)}
                />
            )}
            {passwordModalState && (
                <ResetPasswordModal
                    open={true}
                    user_id={passwordModalState}
                    saving={saving}
                    onReset={onReset}
                    onOpenChange={(open) => !open && setPasswordModalState(null)}
                />
            )}
        </>
    );
}
