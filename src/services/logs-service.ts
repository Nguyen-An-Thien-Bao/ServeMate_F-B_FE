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

export const getLogList = async (params: ListParams) => {
    const res = await apiClient.get('/logs/', {
        params: {
            page: params.page,
            page_size: params.pageSize,
            search: params.textSearch,
        },
    });
    return res.data;
};

export function useGetLogsList(page: number, pageSize: number, textSearch?: string) {
    const userId = useSelector((state: RootState) => state.auth.user?.userId);

    return useQuery({
        queryKey: QUERY_KEYS.LOGS(userId!, {
            page,
            pageSize,
            textSearch,
        }),
        queryFn: () => getLogList({ page, pageSize, textSearch }),
        staleTime: QUERY_TIME.LIST,
        enabled: !!userId,
    });
}
