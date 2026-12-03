export type UserRole = "admin" | "user";

export interface User {
    id: number;
    name: string;
    email: string;
    is_active: boolean;
    password_reseted: boolean;

    // Pendientes de integrar con Spatie
    role?: UserRole;
    permissions?: string[];
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface ChangePasswordPayload {
    password: string;
    password_confirmation: string;
}

export interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    sessionError: string | null;

    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => Promise<void>;
    retrySession: () => Promise<void>;
    changePassword: (data: ChangePasswordPayload) => Promise<void>;
}
