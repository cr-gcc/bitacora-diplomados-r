import { useNavigate } from "react-router";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { diplomaThemes, defaultDiplomaTheme } from "@/config/diplomas/diplomaThemes";
import type { GroupsDates } from "@/pages/dashboard/types/dashboard.types";
import { formatShortDate, truncateText } from "@/lib/utils";

interface Props {
    groupsDates: GroupsDates[];
}

export function GroupCalendarTable({ groupsDates }: Props) {
    const navigate = useNavigate();

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="text-xs text-gray-500 font-medium">#</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Diplomado</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Grupo</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Módulo</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Título</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Profesor</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Inicio</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Termino</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Estatus</TableHead>
                    <TableHead className="text-xs text-gray-500 font-medium">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody className="text-xs text-gray-800">
                {groupsDates.map((group, index) => {
                    const theme = diplomaThemes[group.slug ?? ""] ?? defaultDiplomaTheme;
                    return (
                        <TableRow key={index} className={theme.textColor}>
                            <TableCell className="font-medium">{index + 1}</TableCell>
                            <TableCell>{truncateText(group.diploma, 35)}</TableCell>
                            <TableCell>{group.code}</TableCell>
                            <TableCell>{group.number}</TableCell>
                            <TableCell>{truncateText(group.name, 35)}</TableCell>
                            <TableCell>{truncateText(group.professor, 30)}</TableCell>
                            <TableCell>{formatShortDate(group.start_date)}</TableCell>
                            <TableCell>{formatShortDate(group.end_date)}</TableCell>
                            <TableCell>
                                <Badge
                                    variant="outline"
                                    className={`text-xs border-none font-semibold ${group.status === "approved"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : "bg-amber-100 text-amber-800"
                                        }`}
                                >
                                    {group.status === "approved" ? "Revisado" : "Pendiente"}
                                </Badge>
                            </TableCell>
                            <TableCell className="flex gap-x-2 justify-start items-start">
                                <Button
                                    size="xs"
                                    variant="link"
                                    className="text-xs text-navy font-semibold cursor-pointer hover:no-underline p-0"
                                    onClick={() => navigate(`/diplomados/${group.slug}?grupo=${group.code}`)}
                                >
                                    Ver
                                </Button>
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    )
}