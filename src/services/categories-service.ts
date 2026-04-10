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

export interface CategoryPayload {
    name: string;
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

export const getCategoryWithMenuItem = async (params: ListParams) => {
    const res = await apiClient.get('/products/categories/menu-items/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

export const getCategories = async (params: ListParams) => {
    const res = await apiClient.get('/products/categories/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

const getCategoryById = async (id: string) => {
    const res = await apiClient.get(`/products/categories/${id}/`);
    return res.data;
};

const updateCategory = async (id: string, payload: CategoryPayload) => {
    const res = await apiClient.patch(`/products/categories/${id}/`, payload);
    return res.data;
};

const postNewCategory = async (payload: CategoryPayload) => {
    const res = await apiClient.post(`/products/categories/`, payload);
    return res.data;
};

const deleteCategory = async (id: string | number) => {
    const res = await apiClient.delete(`/products/categories/${id}/`);
    return res.data;
};

// ================= HOOKS =================

export function useGetCategoryWithMenuItem(page: number, pageSize: number = 100, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.CATEGORY_MENUITEM(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getCategoryWithMenuItem({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useCategories(page: number, pageSize: number = 100, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.CATEGORIES(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getCategories({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useGetCategoryById(id: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: ['category-detail', userId, id], // 🔥 tách riêng
        queryFn: () => getCategoryById(id),
        staleTime: QUERY_TIME.DETAIL,
        enabled: !!id && !!userId,
    });
}

export function useUpdateCategory() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: CategoryPayload }) => updateCategory(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['categories', userId],
            });
        },
    });
}

export function usePostNewCategory() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (payload: CategoryPayload) => postNewCategory(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['categories', userId],
            });
        },
    });
}

export function useDeleteCategory() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (id: string | number) => deleteCategory(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['categories', userId],
            });
        },
    });
}
