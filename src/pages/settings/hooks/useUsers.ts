import { useCallback, useEffect, useRef, useState } from "react";
import { userService } from "../services/userService";
import axios from "axios";
import type {
    User,
    CreateUserPayload,
    UpdateUserPayload
} from "../types/user.types";

export function useUsers() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [refreshError, setRefreshError] = useState<string | null>(null);
    const controllerRef = useRef<AbortController | null>(null);

    const loadUsers = useCallback(async (silent = false) => {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        try {
            if (!silent) {
                setLoading(true);
                setError(null);
            } else {
                setRefreshing(true);
            }
            setRefreshError(null);
            const data = await userService.getAll(
                controller.signal
            );
            if (!controller.signal.aborted) {
                setUsers(data);
            }
        } catch (err) {
            if (axios.isCancel(err) || controller.signal.aborted) {
                return;
            }
            if (!silent) {
                setError("No fue posible cargar los usuarios.");
            } else {
                setRefreshError("El usuario se guardó, pero no fue posible actualizar la lista.");
            }
        } finally {
            if (!controller.signal.aborted) {
                if (!silent) {
                    setLoading(false);
                } else {
                    setRefreshing(false);
                }
            }
        }
    }, []);

    const refreshSilent = useCallback(() => {
        loadUsers(true);
    }, [loadUsers]);

    useEffect(() => {
        loadUsers();
        return () => {
            controllerRef.current?.abort();
        };
    }, [loadUsers]);

    const createUser = async (
        data: CreateUserPayload
    ): Promise<User> => {
        setSaving(true);
        let user: User;
        try {
            user = await userService.create(data);
        } finally {
            setSaving(false);
        }
        refreshSilent();
        return user;
    };

    const updateUser = async (
        id: number,
        data: UpdateUserPayload
    ): Promise<User> => {
        setSaving(true);
        try {
            const updatedUser = await userService.update(id, data);
            setUsers(prev =>
                prev.map((user) =>
                    user.id === id ? updatedUser : user)
            );
            return updatedUser;
        } finally {
            setSaving(false);
        }
    };

    const passwordUser = async (
        id: number
    ): Promise<void> => {
        setSaving(true);
        try {
            await userService.password(id);
        } finally {
            setSaving(false);
        }
    };

    return {
        users,
        loading,
        refreshing,
        saving,
        error,
        refreshError,
        refetch: refreshSilent,
        createUser,
        updateUser,
        passwordUser
    };
}