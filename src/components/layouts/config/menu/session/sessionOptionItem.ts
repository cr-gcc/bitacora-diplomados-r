import type { SessionOption } from "@/components/layouts/types/user/menu/option.type";

export const sessionOptionItem: SessionOption[] = [
    {
        label: "Perfil",
        type: 'profile',
        action: () => { },
        variant: 'default',
    },
    {
        label: "Ajustes",
        type: 'settings',
        action: () => { },
        variant: 'default',
    },
    {
        label: "Cerrar sesión",
        type: 'logout',
        action: () => { },
        variant: 'destructive',
    },
];

