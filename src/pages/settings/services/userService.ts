import { api } from "@/services/api/axios";
import type * as UserTypes from '../types/user.types';

export const userService = {
    // All Users
    async getAll(signal?: AbortSignal): Promise<UserTypes.User[]> {
        const response = await api.get<UserTypes.UsersResponse>(
            '/api/v1/users', { signal }
        );
        return response.data.data;
    },

    // Create a new user
    async create(
        data: UserTypes.CreateUserPayload,
        signal?: AbortSignal
    ): Promise<UserTypes.User> {
        const response = await api.post<{
            data: UserTypes.User
        }>(
            '/api/v1/users',
            data,
            { signal }
        );
        return response.data.data;
    },

    // Update user
    async update(
        id: number,
        data: UserTypes.UpdateUserPayload,
        signal?: AbortSignal
    ): Promise<UserTypes.User> {
        const response = await api.patch<{
            data: UserTypes.User
        }>
            (
                `/api/v1/users/${id}`,
                data,
                { signal }
            );
        return response.data.data;
    },
};