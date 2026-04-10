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

export interface TablePayload {
    name: string;
    is_active: boolean;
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

export const getTables = async (params: ListParams) => {
    const res = await apiClient.get('/tables/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

const getTableById = async (id: string) => {
    const res = await apiClient.get(`/tables/${id}/`);
    return res.data;
};

const updateTable = async (id: string, payload: TablePayload) => {
    const res = await apiClient.patch(`/tables/${id}/`, payload);
    return res.data;
};

const postNewTable = async (payload: TablePayload) => {
    const res = await apiClient.post(`/tables/`, payload);
    return res.data;
};

const deleteTable = async (id: string | number) => {
    const res = await apiClient.delete(`/tables/${id}/`);
    return res.data;
};

// ================= HOOKS =================

export function useGetTable(page: number, pageSize: number = 100, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.TABLES(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getTables({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useGetTableById(id: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: ['table-detail', userId, id], // 🔥 tách riêng
        queryFn: () => getTableById(id),
        staleTime: QUERY_TIME.DETAIL,
        enabled: !!id && !!userId,
    });
}

export function useUpdateTable() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: TablePayload }) => updateTable(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['tables', userId],
            });
        },
    });
}

export function usePostNewTable() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (payload: TablePayload) => postNewTable(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['tables', userId],
            });
        },
    });
}

export function useDeleteTable() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (id: string | number) => deleteTable(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['tables', userId],
            });
        },
    });
}
