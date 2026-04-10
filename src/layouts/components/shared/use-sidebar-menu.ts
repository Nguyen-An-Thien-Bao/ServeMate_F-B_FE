import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { filterMenuByRole } from '../../../utils/menu-filter';
import { menuItems } from './menu-items';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../redux/store';

export function useSidebarMenu() {
    const location = useLocation();
    const user = useSelector((state: RootState) => state.auth.user);

    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

    const filteredMenuItems = useMemo(() => {
        if (!user) return [];
        return filterMenuByRole(menuItems, user.role, user.userId);
    }, [user]);

    const isActive = (path?: string): boolean => {
        if (!path) return false;
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const toggleExpand = (label: string) => {
        setExpandedItems((prev) => {
            const newSet = new Set(prev);
            newSet.has(label) ? newSet.delete(label) : newSet.add(label);
            return newSet;
        });
    };

    useEffect(() => {
        const newExpandedItems = new Set<string>();

        filteredMenuItems.forEach((item) => {
            if (item.children) {
                const hasActiveChild = item.children.some(
                    (child) => location.pathname === child.path || location.pathname.startsWith(child.path + '/'),
                );
                if (hasActiveChild) newExpandedItems.add(item.label);
            }
        });

        setExpandedItems(newExpandedItems);
    }, [location.pathname, filteredMenuItems]);

    return {
        menuItems: filteredMenuItems,
        expandedItems,
        isActive,
        toggleExpand,
    };
}
