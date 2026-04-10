import { Navigate, Outlet, useRoutes } from 'react-router-dom';
import AuthLayout from '../layouts/auth-layout';
import MainLayout from '../layouts/main-layout';
import { ProtectedRoute } from './protected-route';
import { PermissionRoute } from './permission-route';
import {
    LoginPage,
    AccessDeniedPage,
    LogsManagementPage,
    MenuItemCreateEditPage,
    TableManagementPage,
    CategoriesManagementPage,
    MenuItemManagementPage,
    TableCreateEditManagementPage,
    CategoriesCreateEditManagementPage,
    OrderListManagementPage,
    OrderListCreateManagementPage,
    OrderItemManagementPage,
    OrderItemEditManagementPage,
    UserCreateEditManagementPage,
    UserManagementPage,
    PaymentsManagementPage,
    RegisterPage,
    PublicOrderPage,
} from './route-config';
import { ROUTE_PATHS } from './route-path';
import { Suspense } from 'react';
import LoadingFallback from '../components/ui-base/loading-fallback';

export const AppRouter = () => {
    const routes = useRoutes([
        // Public route (Login only)
        {
            path: ROUTE_PATHS.LOGIN,
            element: <AuthLayout />,
            children: [{ index: true, element: <LoginPage /> }],
        },
        {
            path: ROUTE_PATHS.REGISTER,
            element: <AuthLayout />,
            children: [{ index: true, element: <RegisterPage /> }],
        },
        {
            path: '/orders/table',
            element: <PublicOrderPage />,
        },

        // Access Denied page (public, but usually accessed from protected routes)
        {
            path: ROUTE_PATHS.ACCESS_DENIED,
            element: <AccessDeniedPage />,
        },

        // Protected routes
        {
            element: (
                <ProtectedRoute>
                    <MainLayout />
                </ProtectedRoute>
            ),

            children: [
                {
                    path: ROUTE_PATHS.ROOT_REDIRECT,
                    element: <Navigate to={ROUTE_PATHS.TABLE} replace />,
                },
                {
                    path: ROUTE_PATHS.MENUITEMS,
                    element: <MenuItemManagementPage />,
                },
                {
                    path: ROUTE_PATHS.CATEGORY,
                    element: <CategoriesManagementPage />,
                },
                {
                    path: ROUTE_PATHS.TABLE,
                    element: <TableManagementPage />,
                },
                {
                    path: ROUTE_PATHS.ORDER,
                    element: (
                        <PermissionRoute requiredRole={['tenantAdmin', 'waiter']}>
                            <OrderListManagementPage />
                        </PermissionRoute>
                    ),
                },
                {
                    path: ROUTE_PATHS.ORDERITEM,
                    element: <OrderItemManagementPage />,
                },
                {
                    path: ROUTE_PATHS.PAYMENT,
                    element: (
                        <PermissionRoute requiredRole="tenantAdmin">
                            <PaymentsManagementPage />
                        </PermissionRoute>
                    ),
                },
                {
                    path: ROUTE_PATHS.USER,
                    element: (
                        <PermissionRoute requiredRole="tenantAdmin">
                            <UserManagementPage />
                        </PermissionRoute>
                    ),
                },
                {
                    element: (
                        <ProtectedRoute>
                            <Outlet />
                        </ProtectedRoute>
                    ),
                    children: [
                        {
                            path: ROUTE_PATHS.MENUITEMS_CREATE,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <MenuItemCreateEditPage />
                                </PermissionRoute>
                            ),
                        },
                        {
                            path: ROUTE_PATHS.MENUITEMS_EDIT,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <MenuItemCreateEditPage />
                                </PermissionRoute>
                            ),
                        },
                    ],
                },
                {
                    element: (
                        <ProtectedRoute>
                            <Outlet />
                        </ProtectedRoute>
                    ),
                    children: [
                        {
                            path: ROUTE_PATHS.TABLE_CREATE,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <TableCreateEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                        {
                            path: ROUTE_PATHS.TABLE_EDIT,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <TableCreateEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                    ],
                },
                {
                    element: (
                        <ProtectedRoute>
                            <Outlet />
                        </ProtectedRoute>
                    ),
                    children: [
                        {
                            path: ROUTE_PATHS.CATEGORY_CREATE,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <CategoriesCreateEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                        {
                            path: ROUTE_PATHS.CATEGORY_EDIT,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <CategoriesCreateEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                    ],
                },
                {
                    element: (
                        <ProtectedRoute>
                            <Outlet />
                        </ProtectedRoute>
                    ),
                    children: [
                        {
                            path: ROUTE_PATHS.ORDER_CREATE,
                            element: (
                                <PermissionRoute requiredRole={['tenantAdmin', 'waiter']}>
                                    <OrderListCreateManagementPage />
                                </PermissionRoute>
                            ),
                        },
                    ],
                },
                {
                    element: (
                        <ProtectedRoute>
                            <Outlet />
                        </ProtectedRoute>
                    ),
                    children: [
                        {
                            path: ROUTE_PATHS.ORDERITEM_EDIT,
                            element: (
                                <PermissionRoute requiredRole={['tenantAdmin', 'waiter']}>
                                    <OrderItemEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                    ],
                },
                {
                    element: (
                        <ProtectedRoute>
                            <Outlet />
                        </ProtectedRoute>
                    ),
                    children: [
                        {
                            path: ROUTE_PATHS.USER_CREATE,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <UserCreateEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                        {
                            path: ROUTE_PATHS.USER_EDIT,
                            element: (
                                <PermissionRoute requiredRole="tenantAdmin">
                                    <UserCreateEditManagementPage />
                                </PermissionRoute>
                            ),
                        },
                    ],
                },
                {
                    path: ROUTE_PATHS.LOGSMANAGEMENT,
                    element: (
                        <PermissionRoute requiredRole="tenantAdmin">
                            <LogsManagementPage />
                        </PermissionRoute>
                    ),
                },
            ],
        },
        // Global 404 (outside protected area)
        {
            path: '*',
            element: <Navigate to={ROUTE_PATHS.LOGIN} replace />,
        },
    ]);

    return <Suspense fallback={<LoadingFallback />}>{routes}</Suspense>;
};
