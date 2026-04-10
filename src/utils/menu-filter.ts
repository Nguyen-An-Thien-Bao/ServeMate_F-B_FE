import type { MenuItem } from '../layouts/components/shared/menu-items';

export const filterMenuByRole = (menu: MenuItem[], role: string, userId?: number | string): MenuItem[] => {
    // SUPER ADMIN
    const isSuperAdmin = Number(userId) === 1;
    if (isSuperAdmin) {
        return menu.filter((item) => ['User', 'Payment', 'Logs'].includes(item.label));
    }

    // TENANT ADMIN -> full quyền
    if (role === 'tenantAdmin' && userId != 1) {
        return menu;
    }

    // WAITER
    if (role === 'waiter') {
        return menu
            .filter((item) => ['Product', 'Table', 'Order'].includes(item.label))
            .map((item) => {
                if (item.label === 'Order') {
                    return {
                        ...item,
                        children: item.children?.filter((child) => ['Order', 'Order Items'].includes(child.label)),
                    };
                }
                return item;
            });
    }

    // CHEF
    if (role === 'chef') {
        return menu
            .filter((item) => item.label === 'Order')
            .map((item) => ({
                ...item,
                children: item.children?.filter((child) => child.label === 'Order Items'),
            }));
    }

    return [];
};
