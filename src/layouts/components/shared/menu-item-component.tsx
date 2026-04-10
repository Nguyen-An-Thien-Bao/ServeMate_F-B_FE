import { ChevronUp } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import type { MenuItem } from "./menu-items";

// Recursive component to render menu items
export interface MenuItemComponentProps {
    item: MenuItem;
    level?: number;
    expandedItems: Set<string>;
    toggleExpand: (label: string) => void;
    isActive: (path?: string) => boolean;
    onItemClick?: () => void;
}

export const MenuItemComponent: React.FC<MenuItemComponentProps> = ({
    item,
    level = 0,
    expandedItems,
    toggleExpand,
    isActive,
    onItemClick,
}) => {
    const location = useLocation();
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.label);
    const itemIsActive = item.path ? isActive(item.path) : false;
    const hasActiveChild = item.children?.some((child) =>
        child.path ? isActive(child.path) : false
    );

    // Determine if this item should be highlighted
    const shouldHighlight = itemIsActive || hasActiveChild;

    if (item.external && item.href) {
        return (
            <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                onClick={onItemClick}
            >
                <div className="hover:bg-fill-black hover:text-text-white-high rounded-xl flex justify-start items-center gap-2 py-2 px-3">
                    <div style={{ width: "fit-content" }}>{item.icon}</div>
                    <p className="text-sm">{item.label}</p>
                </div>
            </a>
        );
    }

    if (hasChildren) {
        return (
            <div className="relative">
                <button
                    onClick={() => toggleExpand(item.label)}
                    className={`relative bg-main-1 z-10 w-full rounded-xl flex justify-between items-center gap-2 py-2 px-3 transition ${
                        shouldHighlight
                            ? "bg-fill-black! text-text-white-high"
                            : "hover:bg-fill-black hover:text-text-white-high"
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <div style={{ width: "fit-content" }}>{item.icon}</div>
                        <p className="text-sm">{item.label}</p>
                    </div>
                    <ChevronUp
                        className={`w-4 h-4 transition-transform ${
                            isExpanded ? "rotate-0" : "rotate-180"
                        }`}
                    />
                </button>
                {isExpanded && (
                    <div className="relative mt-4">
                        {/* Vertical line - behind menu button but above sidebar background */}
                        <div className="absolute top-[-37px] left-3 h-[calc(100%+20px)] w-[40px] border-l-2 rounded-2xl border-stroke-gray-tertiary z-0"></div>

                        <div className="ml-8 relative z-0 flex flex-col gap-2">
                            {item.children?.map((child) => (
                                <div key={child.label} className="relative">
                                    {/* Horizontal line connecting to vertical line */}
                                    <div className="absolute -top-[22px] left-[-19px] w-10 h-[40px] border-b-2 rounded-xl border-stroke-gray-tertiary z-0"></div>
                                    
                                    <div className="relative z-10">
                                        <MenuItemComponent
                                            item={child}
                                            level={level + 1}
                                            expandedItems={expandedItems}
                                            toggleExpand={toggleExpand}
                                            isActive={isActive}
                                            onItemClick={onItemClick}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    }

    if (item.path) {
        const pathIsActive = location.pathname === item.path || location.pathname.startsWith(item.path + "/");
        return (
            <NavLink
                to={item.path}
                onClick={onItemClick}
                className={pathIsActive
                    ? "bg-fill-black! text-text-white-high rounded-xl block"
                    : "bg-main-1 hover:bg-fill-black hover:text-text-white-high rounded-xl block"
                }
            >
                <div className=" flex justify-start items-center gap-2 py-2 px-3">
                    <div>{item.icon}</div>
                    <p className="text-sm">{item.label}</p>
                </div>
            </NavLink>
        );
    }

    return null;
};

