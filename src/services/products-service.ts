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

export const getMenuItemList = async (params: ListParams) => {
    const res = await apiClient.get('/products/menu-items/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

const getMenuItemById = async (id: string) => {
    const res = await apiClient.get(`/products/menu-items/${id}/`);
    return res.data;
};

const updateMenuItem = async (id: string, payload: any) => {
    const res = await apiClient.patch(`/products/menu-items/${id}/`, payload);
    return res.data;
};

const postNewMenuItem = async (payload: any) => {
    const res = await apiClient.post(`/products/menu-items/`, payload);
    return res.data;
};

const deleteMenuItem = async (id: string | number) => {
    const res = await apiClient.delete(`/products/menu-items/${id}/`);
    return res.data;
};

// ================= HOOKS =================

export function useGetMenuItemList(page: number, pageSize: number, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.MENU_ITEMS(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getMenuItemList({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useGetMenuItemById(id: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.MENU_ITEM_DETAIL(userId!, id),
        queryFn: () => getMenuItemById(id),
        staleTime: QUERY_TIME.DETAIL,
        enabled: !!id && !!userId,
    });
}

export function useUpdateMenuItem() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: any }) => updateMenuItem(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['menu-items', userId],
            });
        },
    });
}

export function usePostNewMenuItem() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (payload: any) => postNewMenuItem(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['menu-items', userId],
            });
        },
    });
}

export function useDeleteMenuItem() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (id: string | number) => deleteMenuItem(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['menu-items', userId],
            });
        },
    });
}
