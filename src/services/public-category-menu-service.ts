import { useQuery } from '@tanstack/react-query';
import { publicClient } from '../lib/api-client';

export interface Category {
    id: number;
    name: string;
}

export interface MenuItem {
    image_url: string;
    id: number;
    name: string;
    price: number;
    image?: string;
    category: number;
}

export interface PublicMenuResponse {
    categories: Category[];
    menu_items: MenuItem[];
}

const getPublicMenu = async (code?: string) => {
    const res = await publicClient.get(`public/menu/${code}/`);
    return res.data;
};

export const usePublicMenu = (code?: string) => {
    return useQuery<PublicMenuResponse>({
        queryKey: ['public-menu', code],
        queryFn: () => getPublicMenu(code),
        enabled: !!code,
    });
};
