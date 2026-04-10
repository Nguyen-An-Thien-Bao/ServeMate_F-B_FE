import { Navigate } from 'react-router-dom';
import { ROUTE_PATHS } from './route-path';
import { useAppSelector } from '../hooks/redux-hooks';

export type Role = 'tenantAdmin' | 'waiter' | 'chef';

interface PermissionRouteProps {
    requiredRole: Role | Role[];
    children: React.ReactNode;
}

export const PermissionRoute = ({ requiredRole, children }: PermissionRouteProps) => {
    const { user } = useAppSelector((state: any) => state.auth);

    if (!user) {
        return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
    }

    const { role } = user;

    const hasPermission = Array.isArray(requiredRole) ? requiredRole.includes(role) : role === requiredRole;

    if (!hasPermission) {
        return <Navigate to={ROUTE_PATHS.ACCESS_DENIED} replace />;
    }

    return <>{children}</>;
};
