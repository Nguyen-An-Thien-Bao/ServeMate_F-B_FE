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
export const APP_TITLE = "ServeMate";

/**
 * Page metadata mapping
 */
export const PAGE_METADATA: Record<string, PageMetadata> = {
    // Authentication pages
    LOGIN: {
        title: "Login",
        description: "Sign in to access ServeMate service",
    },
    ACCESS_DENIED: {
        title: "Access Denied",
        description: "You don't have permission to access this page",
    },

    // Management pages
    PRODUCT: {
        title: "Product Management",
        description: "Manage and view all products in the ServeMate system",
    },
    DEVICE: {
        title: "Device Management",
        description: "Manage and monitor ServeMate devices",
    },
    MODEL: {
        title: "Model Management",
        description: "Manage product models and configurations",
    },
    LAYOUT: {
        title: "Layout Management",
        description: "Create and manage ServeMate layouts",
    },
    LAYOUT_CREATE: {
        title: "Create Layout",
        description: "Create a new ServeMate layout",
    },
    LAYOUT_EDIT: {
        title: "Edit Layout",
        description: "Edit existing ServeMate layout",
    },
    LOGS: {
        title: "Logs Management",
        description: "View and manage system logs and activities",
    },
    LABEL: {
        title: "Label Management",
        description: "Manage labels and configurations",
    },
} as const;

/**
 * Helper function to get page metadata by key
 */
export const getPageMetadata = (key: keyof typeof PAGE_METADATA): PageMetadata => {
    return PAGE_METADATA[key] || { title: APP_TITLE, description: "" };
};

