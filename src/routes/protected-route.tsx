import { Navigate } from "react-router-dom";
import type { RootState } from "../redux/store";
import { useAppSelector } from "../hooks/redux-hooks";
import { ROUTE_PATHS } from "./route-path";

/**
 * ProtectedRoute: Check authentication only (not permissions)
 * Use PermissionRoute inside for permission checks
 */
export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const authState = useAppSelector((state: RootState) => state.auth);

    if (!authState.accessToken || !authState.user) {
    return <Navigate to="/login" replace />;
  }

    if (!authState.user) {
        return <div>Loading user...</div>;
    }

    if (!authState.user.role) {
        return <div>Loading permissions...</div>;
    }

    if (!authState.accessToken || !authState.isAuthenticated) {
        return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
    }

    return <>{children}</>;
};
