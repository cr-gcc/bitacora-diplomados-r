import { useState } from "react"
import { useNavigate } from "react-router"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SessionButton } from "@/components/layouts/components/menu/session/SessionButton"
import { SessionOption } from "@/components/layouts/components/menu/session/SessionOption"
import { sessionOptionItem } from "@/components/layouts/config/menu/session/sessionOptionItem.ts"
import { ProfileModal } from "@components/layouts/components/modals/user/ProfileModal"
import { useAuth } from "@/auth/hooks/useAuth"

export function SessionMenu() {
    const [openProfile, setOpenProfile] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        if (isLoggingOut) return;
        setIsLoggingOut(true);

        try {
            await logout();
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        } finally {
            navigate("/login", { replace: true });
        }
    };

    const handleSettings = () => {
        navigate("/ajustes");
    }

    const handleProfile = () => {
        setOpenProfile(true);
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger render={
                    <SessionButton />
                } />
                <DropdownMenuContent className="p-0">
                    {
                        sessionOptionItem.map((option) => (
                            <SessionOption
                                key={option.label}
                                {...option}
                                action={
                                    option.type === "logout" ? handleLogout :
                                        option.type === "settings" ? handleSettings :
                                            handleProfile
                                }
                            />
                        ))
                    }
                </DropdownMenuContent>
            </DropdownMenu>
            <ProfileModal open={openProfile} onOpenChange={setOpenProfile} />
        </>
    )
}