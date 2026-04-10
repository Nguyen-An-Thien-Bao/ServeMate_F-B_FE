import { LogOut, X } from 'lucide-react';
import { Divider, List, Drawer } from '@mui/material';
import { MenuItemComponent } from './shared/menu-item-component';
import { useSidebarMenu } from './shared/use-sidebar-menu';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../hooks/redux-hooks';
import { logout } from '../../redux/slices/auth-slice';
import type { RootState } from '../../redux/store';
import { ROUTE_PATHS } from '../../routes/route-path';

interface MobileDrawerProps {
    open: boolean;
    onClose: () => void;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({ open, onClose }) => {
    const { menuItems, expandedItems, isActive, toggleExpand } = useSidebarMenu();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useSelector((state: RootState) => state.auth?.user);

    const handleItemClick = () => {
        onClose();
    };

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: 280,
                    backgroundColor: 'var(--color-main-1)',
                },
            }}
        >
            <div className="h-full bg-main-1 p-4 flex flex-col justify-between">
                {/* Header with close button */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center justify-start gap-4">
                            <img className="w-8 h-6" src="/icons/logo.png" alt="Logo" />
                            <p className="text-[18px] font-bold leading-[26px] text-fill-black">ServeMate</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-fill-black hover:text-text-white-high rounded-xl transition"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <Divider />

                    <div className="pt-6">
                        <List
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                                padding: '0',
                            }}
                        >
                            {menuItems.map((item) => (
                                <MenuItemComponent
                                    key={item.label}
                                    item={item}
                                    expandedItems={expandedItems}
                                    toggleExpand={toggleExpand}
                                    isActive={isActive}
                                    onItemClick={handleItemClick}
                                />
                            ))}
                        </List>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <Divider />
                    {/* User */}
                    <div className="flex items-center justify-between bg-black/10 p-2 rounded-lg">
                        <div className="flex items-center gap-3">
                            <img src="https://i.pravatar.cc/40" className="h-8 w-8 rounded-full object-cover" />
                            <div>
                                <p className="text-sm font-semibold capitalize">
                                    {user?.username === '' ? 'Admin' : user?.username}
                                </p>
                                <p className="text-xs text-black/70 capitalize">
                                    {user?.role === 'tenantAdmin' ? 'Tenant Admin' : user?.role}
                                </p>
                            </div>
                        </div>

                        <span className="text-xs">
                            <LogOut
                                className="hover:cursor-pointer hover:opacity-80"
                                onClick={() => {
                                    dispatch(logout());
                                    navigate(ROUTE_PATHS.LOGIN, { replace: true });
                                }}
                            />
                        </span>
                    </div>
                </div>
            </div>
        </Drawer>
    );
};

export default MobileDrawer;
