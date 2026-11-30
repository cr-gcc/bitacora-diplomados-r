export interface User {
    id: number;
    name: string;
    email: string;
    roles: string[];
    permissions: string[];
}

export interface UsersResponse {
    data: User[];
}

export type CreateUserPayload = Omit<User, 'id' | 'roles' | 'permissions'>;

export type UpdateUserPayload = Partial<CreateUserPayload>;