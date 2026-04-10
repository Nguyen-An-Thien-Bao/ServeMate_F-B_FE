/**
 * Notification message types
 */
export type NotificationType = "SUCCESS" | "ERROR" | "WARNING" | "INFO";

/**
 * Notification message structure
 */
export interface NotificationMessage {
    type: NotificationType;
    title: string;
    message: string;
}

/**
 * Product-related notification messages
 */
export const PRODUCT_NOTIFICATIONS = {
    CREATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Product Created",
        message: "Product has been created successfully.",
    },
    UPDATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Product Updated",
        message: "Product has been updated successfully.",
    },
    DELETE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Product Deleted",
        message: "Product has been deleted successfully.",
    },
    CREATE_ERROR: {
        type: "error" as NotificationType,
        title: "Create Failed",
        message: "Failed to create product. Please try again.",
    },
    UPDATE_ERROR: {
        type: "error" as NotificationType,
        title: "Update Failed",
        message: "Failed to update product. Please try again.",
    },
    DELETE_ERROR: {
        type: "error" as NotificationType,
        title: "Delete Failed",
        message: "Failed to delete product. Please try again.",
    },
    NOT_FOUND: {
        type: "warning" as NotificationType,
        title: "Product Not Found",
        message: "The requested product could not be found.",
    },
    VALIDATION_ERROR: {
        type: "error" as NotificationType,
        title: "Validation Error",
        message: "Please check the product information and try again.",
    },
} as const;

/**
 * Layout-related notification messages
 */
export const LAYOUT_NOTIFICATIONS = {
    CREATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Layout Created",
        message: "Layout has been created successfully.",
    },
    UPDATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Layout Updated",
        message: "Layout has been updated successfully.",
    },
    DELETE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Layout Deleted",
        message: "Layout has been deleted successfully.",
    },
    CREATE_ERROR: {
        type: "error" as NotificationType,
        title: "Create Failed",
        message: "Failed to create layout. Please try again.",
    },
    UPDATE_ERROR: {
        type: "error" as NotificationType,
        title: "Update Failed",
        message: "Failed to update layout. Please try again.",
    },
    DELETE_ERROR: {
        type: "error" as NotificationType,
        title: "Delete Failed",
        message: "Failed to delete layout. Please try again.",
    },
    SAVE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Layout Saved",
        message: "Layout changes have been saved successfully.",
    },
    SAVE_ERROR: {
        type: "error" as NotificationType,
        title: "Save Failed",
        message: "Failed to save layout. Please try again.",
    },
} as const;

/**
 * Model-related notification messages
 */
export const MODEL_NOTIFICATIONS = {
    CREATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Model Created",
        message: "Model has been created successfully.",
    },
    UPDATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Model Updated",
        message: "Model has been updated successfully.",
    },
    DELETE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Model Deleted",
        message: "Model has been deleted successfully.",
    },
    CREATE_ERROR: {
        type: "error" as NotificationType,
        title: "Create Failed",
        message: "Failed to create model. Please try again.",
    },
    UPDATE_ERROR: {
        type: "error" as NotificationType,
        title: "Update Failed",
        message: "Failed to update model. Please try again.",
    },
    DELETE_ERROR: {
        type: "error" as NotificationType,
        title: "Delete Failed",
        message: "Failed to delete model. Please try again.",
    },
} as const;

/**
 * Device-related notification messages
 */
export const DEVICE_NOTIFICATIONS = {
    CREATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Device Created",
        message: "Device has been created successfully.",
    },
    UPDATE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Device Updated",
        message: "Device has been updated successfully.",
    },
    DELETE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Device Deleted",
        message: "Device has been deleted successfully.",
    },
    CREATE_ERROR: {
        type: "error" as NotificationType,
        title: "Create Failed",
        message: "Failed to create device. Please try again.",
    },
    UPDATE_ERROR: {
        type: "error" as NotificationType,
        title: "Update Failed",
        message: "Failed to update device. Please try again.",
    },
    DELETE_ERROR: {
        type: "error" as NotificationType,
        title: "Delete Failed",
        message: "Failed to delete device. Please try again.",
    },
    CONNECTION_ERROR: {
        type: "error" as NotificationType,
        title: "Connection Failed",
        message: "Failed to connect to device. Please check the connection.",
    },
} as const;

/**
 * Authentication-related notification messages
 */
export const AUTH_NOTIFICATIONS = {
    LOGIN_SUCCESS: {
        type: "success" as NotificationType,
        title: "Login Successful",
        message: "You have been logged in successfully.",
    },
    LOGIN_ERROR: {
        type: "error" as NotificationType,
        title: "Login Failed",
        message: "Invalid credentials. Please try again.",
    },
    LOGOUT_SUCCESS: {
        type: "success" as NotificationType,
        title: "Logged Out",
        message: "You have been logged out successfully.",
    },
    SESSION_EXPIRED: {
        type: "warning" as NotificationType,
        title: "Session Expired",
        message: "Your session has expired. Please login again.",
    },
    UNAUTHORIZED: {
        type: "error" as NotificationType,
        title: "Unauthorized",
        message: "You don't have permission to access this resource.",
    },
    PERMISSION_DENIED: {
        type: "error" as NotificationType,
        title: "Permission Denied",
        message: "You don't have the required permissions to perform this action.",
    },
} as const;

/**
 * General notification messages
 */
export const GENERAL_NOTIFICATIONS = {
    SAVE_SUCCESS: {
        type: "success" as NotificationType,
        title: "Saved",
        message: "Changes have been saved successfully.",
    },
    SAVE_ERROR: {
        type: "error" as NotificationType,
        title: "Save Failed",
        message: "Failed to save changes. Please try again.",
    },
    DELETE_CONFIRM: {
        type: "warning" as NotificationType,
        title: "Confirm Delete",
        message: "Are you sure you want to delete this item?",
    },
    NETWORK_ERROR: {
        type: "error" as NotificationType,
        title: "Network Error",
        message: "Network connection error. Please check your internet connection.",
    },
    SERVER_ERROR: {
        type: "error" as NotificationType,
        title: "Server Error",
        message: "An error occurred on the server. Please try again later.",
    },
    LOADING: {
        type: "info" as NotificationType,
        title: "Loading",
        message: "Please wait while we process your request.",
    },
    NO_DATA: {
        type: "info" as NotificationType,
        title: "No Data",
        message: "No data available to display.",
    },
    SEARCH_NO_RESULTS: {
        type: "info" as NotificationType,
        title: "No Results",
        message: "No results found for your search.",
    },
} as const;
