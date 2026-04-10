/**
 * Page metadata constants
 * Used for setting document title and meta description for each page
 */

export interface PageMetadata {
    title: string;
    description: string;
}

/**
 * Base application title
 */
export const APP_TITLE = 'ServeMate';

/**
 * Page metadata mapping
 */
export const PAGE_METADATA: Record<string, PageMetadata> = {
    // Authentication & User
    LOGIN: {
        title: 'Login',
        description: 'Sign in to access ServeMate system',
    },
    USER: {
        title: 'User Management',
        description: 'Manage system users, roles, and permissions',
    },

    // Core restaurant domain
    CATEGORY: {
        title: 'Category Management',
        description: 'Manage menu categories',
    },
    MENU_ITEM: {
        title: 'Menu Item Management',
        description: 'Manage menu items and pricing',
    },
    TABLE: {
        title: 'Table Management',
        description: 'Manage restaurant tables and seating',
    },

    // Orders & Payments
    ORDER: {
        title: 'Order Management',
        description: 'View and manage customer orders',
    },
    ORDER_ITEM: {
        title: 'Order Details',
        description: 'View items inside each order',
    },
    PAYMENT: {
        title: 'Payment Management',
        description: 'Track and manage payment transactions',
    },

    // System
    LOGS: {
        title: 'System Logs',
        description: 'View system activities and audit logs',
    },

    ACCESS_DENIED: {
        title: 'Access Denied',
        description: "You don't have permission to access this page",
    },
} as const;

/**
 * Helper function to get page metadata by key
 */
export const getPageMetadata = (key: keyof typeof PAGE_METADATA): PageMetadata => {
    return PAGE_METADATA[key] || { title: APP_TITLE, description: '' };
};
