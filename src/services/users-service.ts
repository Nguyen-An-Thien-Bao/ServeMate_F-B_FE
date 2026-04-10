import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS, QUERY_TIME } from '../constants/reactQuery';
import { apiClient } from '../lib/api-client';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';

interface ListParams {
    page: number;
    pageSize: number;
    textSearch?: string;
}

export interface UserPayload {
    role: string;
    username: string;
    email: string;
    password: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        page: number;
        page_size: number;
        totalItems: number;
        totalPages: number;
    };
}

// ================= API =================

export const getUsers = async (params: ListParams) => {
    const res = await apiClient.get('/users/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

const getUserById = async (id: string) => {
    const res = await apiClient.get(`/users/${id}/`);
    return res.data;
};

const updateUser = async (id: string, payload: UserPayload) => {
    const res = await apiClient.patch(`/users/${id}/`, payload);
    return res.data;
};

const postNewUser = async (payload: UserPayload) => {
    const res = await apiClient.post(`/users/register/`, payload);
    return res.data;
};

const deleteUser = async (id: string | number) => {
    const res = await apiClient.delete(`/users/${id}/`);
    return res.data;
};

// ================= HOOKS =================

export function useGetUserList(page: number, pageSize: number = 100, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.USERS(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getUsers({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useGetUserById(id: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: ['user-detail', userId, id], // 🔥 tách riêng
        queryFn: () => getUserById(id),
        staleTime: QUERY_TIME.DETAIL,
        enabled: !!id && !!userId,
    });
}

export function useUpdateUser() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: UserPayload }) => updateUser(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['users', userId],
            });
        },
    });
}

export function usePostNewUser() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (payload: UserPayload) => postNewUser(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['users', userId],
            });
        },
    });
}

export function useRegister() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: UserPayload) => postNewUser(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['users'],
            });
        },
    });
}

export function useDeleteUser() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (id: string | number) => deleteUser(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['users', userId],
            });
        },
    });
}
