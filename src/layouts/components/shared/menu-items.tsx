import {
    FileText,
    Utensils,
    TabletSmartphone,
    Settings,
    WalletMinimal,
    Table
} from "lucide-react";
import { ROUTE_PATHS } from "../../../routes/route-path";
import type { ReactNode } from "react";
// Type definition for menu items with recursive children support
export interface MenuItem {
    label: string;
    path?: string;
    icon?: ReactNode;
    children?: MenuItem[];
    external?: boolean;
    href?: string;
}

export const menuItems: MenuItem[] = [
    {
        label: "Product",
        icon: <Utensils className="w-5 h-5" />,
        children: [
            {
                label: "Menu",
                path: ROUTE_PATHS.MENUITEMS,
            },
             {
                label: "Category",
                path: ROUTE_PATHS.CATEGORY,
            },
        ],
    },
    {
        label: "Table",
        path: ROUTE_PATHS.TABLE,
        icon: <Table className="w-5 h-5" />,
    },
    {
        label: "Order",
        icon: <Settings className="w-5 h-5" />,
        children: [
            {
                label: "Order",
                path: ROUTE_PATHS.ORDER,
            },
             {
                label: "Order Items",
                path: ROUTE_PATHS.ORDERITEM,
            },
        ],
    },
    {
        label: "User",
        path: ROUTE_PATHS.USER,
        icon: <TabletSmartphone className="w-5 h-5" />,
    },
    {
        label: "Payment",
        path: ROUTE_PATHS.PAYMENT,
        icon: <WalletMinimal className="w-5 h-5" />,
    },
    {
        label: "Logs",
        path: ROUTE_PATHS.LOGSMANAGEMENT,
        icon: <FileText className="w-5 h-5" />,
    },
];

