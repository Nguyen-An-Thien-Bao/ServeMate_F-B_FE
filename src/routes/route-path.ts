export const ROUTE_PATHS = {
    LOGIN: '/login',
    REGISTER: '/register',

    ACCESS_DENIED: '/access-denied',
    // Redirect root "/" → "/product"
    ROOT_REDIRECT: '/',

    TABLE: '/tables',
    TABLE_CREATE: '/tables/create',
    TABLE_EDIT: '/tables/:id',

    CATEGORY: '/products/categories',
    CATEGORY_CREATE: '/products/categories/create',
    CATEGORY_EDIT: '/products/categories/:id',

    MENUITEMS: '/products/menu-items',
    MENUITEMS_CREATE: '/products/menu-items/create',
    MENUITEMS_EDIT: '/products/menu-items/:id',

    ORDER: '/orders/list',
    ORDER_CREATE: '/orders/list/create',
    ORDER_TABLE: '/orders/table/?code=',

    ORDERITEM: '/orders/items',
    ORDERITEM_EDIT: '/orders/items/:id',

    USER: '/users',
    USER_CREATE: '/users/create',
    USER_EDIT: '/users/:id',

    PAYMENT: '/payments',

    LOGSMANAGEMENT: '/logs',
} as const;
