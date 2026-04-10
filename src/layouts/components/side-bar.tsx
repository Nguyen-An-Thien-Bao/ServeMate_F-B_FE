import { Divider, List } from '@mui/material';
import { MenuItemComponent } from './shared/menu-item-component';
import { useSidebarMenu } from './shared/use-sidebar-menu';
import { LogOut, CircleUserRound } from 'lucide-react';
import { logout } from '../../redux/slices/auth-slice';
import { useAppDispatch } from '../../hooks/redux-hooks';
import { ROUTE_PATHS } from '../../routes/route-path';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { queryClient } from '../../lib/react-query';

function SideBar() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { menuItems, expandedItems, isActive, toggleExpand } = useSidebarMenu();
    const user = useSelector((state: RootState) => state.auth?.user);

    return (
        <div className="h-screen bg-main-1 p-4 flex flex-col justify-between">
            <div>
                {/* Logo */}
                <div className="flex items-center justify-start gap-4 mb-6">
                    <img className="w-8 h-6" src="/icons/logo.png" alt="Logo" />
                    <p className="text-[18px] font-bold leading-[26px] text-fill-black">ServeMate</p>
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
                            />
                        ))}
                    </List>
                </div>
            </div>

            {/* User section */}
            <div className="flex flex-col gap-6">
                <Divider />
                <div className="flex items-center justify-between bg-black/10 p-2 rounded-lg">
                    <div className="flex items-center gap-3">
                        <CircleUserRound className="h-7 w-7 rounded-full object-cover" />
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
                                queryClient.clear();
                                navigate(ROUTE_PATHS.LOGIN, { replace: true });
                            }}
                        />
                    </span>
                </div>
            </div>
        </div>
    );
}

export default SideBar;
