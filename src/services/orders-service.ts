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

export const getOrderList = async (params: ListParams) => {
    const res = await apiClient.get('/orders/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

const deleteOrder = async (id: string | number) => {
    const res = await apiClient.delete(`/orders/${id}/`);
    return res.data;
};

const postNewOrder = async (payload: { table: string; items: { menu_item: string; quantity: number }[] }) => {
    const res = await apiClient.post(`/orders/`, payload);
    return res.data;
};

// ================= HOOKS =================

export function useGetOrderList(page: number, pageSize: number, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.ORDERS(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getOrderList({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

export function useDeleteOrder() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (id: string | number) => deleteOrder(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['orders', userId],
            });
        },
    });
}

export function usePostNewOrder() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: (payload: { table: string; items: { menu_item: string; quantity: number }[] }) =>
            postNewOrder(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['orders', userId],
            });
        },
    });
}

const markOrderPaid = async (id: string | number, payload: { method: 'cash' | 'stripe' }) => {
    const res = await apiClient.post(`/orders/${id}/mark-paid/`, payload);
    return res.data;
};

export function useMarkOrderPaid() {
    const queryClient = useQueryClient();
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useMutation({
        mutationFn: ({ id, payload }: { id: string | number; payload: { method: 'cash' | 'stripe' } }) =>
            markOrderPaid(id, payload),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['orders', userId] });
            queryClient.invalidateQueries({ queryKey: ['order-items', userId] });
            queryClient.invalidateQueries({ queryKey: ['payments', userId] });
        },
    });
}
