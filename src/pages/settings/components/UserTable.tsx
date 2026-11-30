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
import type { User } from "@/pages/settings/types/user.types";

interface UserTableProps {
    users: User[];
}

export function UserTable({ users }: UserTableProps) {
    return (
        <Table>
            <TableCaption className="caption-top mt-1.5">
                <div className="flex justify-between items-center">
                    <h2 className="text-4xl">Usuarios</h2>
                    <Button
                        size="xs"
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
                    <TableHead className="text-xs text-gray-500 font-medium">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody className="text-xs text-gray-800">
                {users.map((user, index) => (
                    <TableRow key={user.id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.roles?.join(", ")}</TableCell>
                        <TableCell>{user.permissions?.join(", ")}</TableCell>
                        <TableCell>
                            <Button
                                size="xs"
                                variant="link"
                                className="text-xs text-navy font-semibold cursor-pointer hover:no-underline p-0"
                            >
                                Editar
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}