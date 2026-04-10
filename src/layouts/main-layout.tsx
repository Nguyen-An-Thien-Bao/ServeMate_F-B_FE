import SideBar from './components/side-bar';
import MobileDrawer from './components/mobile-sidebar';
import MobileHeader from './components/mobile-header';
import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { useIsMobile } from '../hooks/use-is-moblie';

function MainLayout() {
    const isMobile = useIsMobile();
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <div className="relative h-screen">
            {/* Desktop Sidebar */}
            {!isMobile && (
                <div className="fixed left-0 top-0 h-full w-[230px] z-10">
                    <SideBar />
                </div>
            )}

            {/* Mobile Header */}
            {isMobile && (
                <>
                    <MobileHeader onMenuClick={() => setDrawerOpen(true)} />
                    <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
                </>
            )}

            {/* Main Content */}
            <main className={`p-2 lg:p-6 bg-fill-black h-screen overflow-y-auto ${!isMobile ? 'ml-[230px]' : 'pt-24'}`}>
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;
