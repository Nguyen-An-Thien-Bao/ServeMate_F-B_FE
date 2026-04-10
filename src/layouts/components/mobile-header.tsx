import { Menu } from 'lucide-react';

interface MobileHeaderProps {
    onMenuClick: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-main-1 z-20 flex items-center justify-between px-2 md:px-4 lg:hidden">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className=" md:p-2 rounded-xl hover:bg-fill-vibrant-tertiary transition"
                    aria-label="Open menu"
                >
                    <Menu className="w-6 h-6 text-text-white-high" />
                </button>
                <div className="flex items-center gap-2">
                    <img className="w-8 h-6" src="/icons/logo.png" alt="Logo" />
                    <p className="text-[18px] font-bold leading-[26px] text-text-white-high">ServeMate</p>
                </div>
            </div>
        </header>
    );
};

export default MobileHeader;
