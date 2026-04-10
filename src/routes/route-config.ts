import { lazy } from 'react';

export const LoginPage = lazy(() => import('../pages/login'));
export const RegisterPage = lazy(() => import('../pages/register'));
export const PublicOrderPage = lazy(() => import('../pages/order'));

export const AccessDeniedPage = lazy(() => import('../pages/access-denied'));

export const TableManagementPage = lazy(() => import('../pages/tables'));
export const TableCreateEditManagementPage = lazy(() => import('../pages/tables/create-table'));

export const CategoriesManagementPage = lazy(() => import('../pages/product/categories'));
export const CategoriesCreateEditManagementPage = lazy(() => import('../pages/product/categories/create-category'));

export const MenuItemManagementPage = lazy(() => import('../pages/product/menu-items'));
export const MenuItemCreateEditPage = lazy(() => import('../pages/product/menu-items/create-menuItems'));

export const OrderListManagementPage = lazy(() => import('../pages/order/list'));
export const OrderListCreateManagementPage = lazy(() => import('../pages/order/list/create-order'));

export const OrderItemManagementPage = lazy(() => import('../pages/order/items'));
export const OrderItemEditManagementPage = lazy(() => import('../pages/order/items/edit-menuItems'));

export const UserManagementPage = lazy(() => import('../pages/user'));
export const UserCreateEditManagementPage = lazy(() => import('../pages/user/create-user'));

export const LogsManagementPage = lazy(() => import('../pages/logs'));

export const PaymentsManagementPage = lazy(() => import('../pages/payments'));
