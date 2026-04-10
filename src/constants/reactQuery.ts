export const QUERY_TIME = {
    LIST: 60 * 1000,
    DETAIL: 0,
    CACHE_TIME: 15 * 60 * 1000,
    RETRY_DELAY: 1000,
};

export const QUERY_RETRY = {
    DEFAULT: 1,
    NONE: 0,
};

export const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_PAGE_SIZE: 20,
    PAGE_SIZE_OPTIONS: [20, 50, 100],
};

export const QUERY_KEYS = {
    AUTH: {
        ME: ['auth', 'me'] as const,
    },

    // PRODUCT: {
    //     LIST: (params: any) => ['products', params],
    //     MENU_ITEMS: (params: any) => ['menu-items', params],
    //     CATEGORIES: (params: any) => ['categories', params],
    //     CATEGORY_MENUITEM: (params: any) => ['category-menuItem', params],
    //     TABLES: (params: any) => ['tables', params],
    //     LOGS: (params: any) => ['logs', params],
    //     PAYMENTS: (params: any) => ['payments', params],
    //     ORDERS: (params: any) => ['orders', params],
    //     ORDER_ITEMS: (params: any) => ['order-items', params],
    //     USERS: (params: any) => ['users', params],
    // },
    // PRODUCTS: (tenantId: string, params: any) => ['products', tenantId, params],
    MENU_ITEMS: (tenantId: string, params: any) => ['menu-items', tenantId, params],
    MENU_ITEM_DETAIL: (tenantId: string, id: string) => ['menu-item', tenantId, id],

    CATEGORIES: (tenantId: string, params: any) => ['categories', tenantId, params],
    CATEGORY_MENUITEM: (tenantId: string, params: any) => ['category-menuItem', tenantId, params],

    TABLES: (tenantId: string, params: any) => ['tables', tenantId, params],
    LOGS: (tenantId: string, params: any) => ['logs', tenantId, params],
    PAYMENTS: (tenantId: string, params: any) => ['payments', tenantId, params],
    ORDERS: (tenantId: string, params: any) => ['orders', tenantId, params],
    ORDER_ITEMS: (tenantId: string, params: any) => ['order-items', tenantId, params],
    USERS: (tenantId: string, params: any) => ['users', tenantId, params],
    REGISTER: (params: any) => ['users', params],
};
