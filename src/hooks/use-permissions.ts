import { useAppSelector } from './redux-hooks';
import type { RootState } from '../redux/store';
// import type { PermissionValue } from "../constants/permissions";

/**
 * Hook to check user permissions
 */
export function usePermissions() {
    const { user } = useAppSelector((state: RootState) => state.auth);
    const permissions = user?.permissions || [];

    /**
     * Check if user has a specific permission
     */
    const hasPermission = (permission: string): boolean => {
        return permissions.includes(permission);
    };

    /**
     * Check if user has any of the provided permissions
     */
    const hasAnyPermission = (requiredPermissions: string[]): boolean => {
        return requiredPermissions.some((permission) => permissions.includes(permission));
    };

    /**
     * Check if user has all of the provided permissions
     */
    const hasAllPermissions = (requiredPermissions: string[]): boolean => {
        return requiredPermissions.every((permission) => permissions.includes(permission));
    };

    /**
     * Get all user permissions
     */
    const getUserPermissions = (): string[] => {
        return permissions;
    };

    return {
        permissions,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        getUserPermissions,
    };
}
