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

export const getOrderItemList = async (params: ListParams) => {
    const res = await apiClient.get('/orders/items/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

const deleteOrderItem = async (id: string | number) => {
    const res = await apiClient.delete(`/orders/items/${id}/`);
    return res.data;
};

export const getOrderItemById = async (id: string | number) => {
    const res = await apiClient.get(`/orders/items/${id}/`);
    return res.data;
};

export const updateOrderItem = async (id: string | number, payload: any) => {
    const res = await apiClient.patch(`/orders/items/${id}/`, payload);
    return res.data;
};

// ================= HOOKS =================

export function useGetOrderItemList(page: number, pageSize: number, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.ORDER_ITEMS(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getOrderItemList({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useDeleteOrderItem() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (id: string | number) => deleteOrderItem(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['order-items', userId],
            });
        },
    });
}

export function useGetOrderItemById(id: string | number) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.ORDER_ITEMS(userId!, { id }),
        queryFn: () => getOrderItemById(id),
        staleTime: QUERY_TIME.DETAIL,
        enabled: !!id && !!userId,
    });
}

export function useUpdateOrderItem() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: ({ id, payload }: { id: string | number; payload: any }) => updateOrderItem(id, payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ['order-items', userId],
            });
            queryClient.invalidateQueries({
                queryKey: QUERY_KEYS.ORDER_ITEMS(userId!, { id: variables.id }),
            });
        },
    });
}
