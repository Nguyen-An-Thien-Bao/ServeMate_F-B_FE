import { useQuery } from '@tanstack/react-query';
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

export const getPaymentList = async (params: ListParams) => {
    const res = await apiClient.get('/payments/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

export const createPaymentIntent = async (payload: {
    table: string;
    items: { menu_item: number; quantity: number }[];
}) => {
    const res = await apiClient.post('/payments/create-intent/', payload);
    return res.data;
};

// ================= HOOK =================

export function useGetPaymentList(page: number, pageSize: number, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.PAYMENTS(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getPaymentList({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}

import { useMutation } from '@tanstack/react-query';

export const useCreatePaymentIntent = () => {
    return useMutation({
        mutationFn: createPaymentIntent,
    });
};
