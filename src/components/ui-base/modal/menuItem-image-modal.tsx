import type React from 'react';

const MenuItemImageModal: React.FC<{ image_url: string }> = ({ image_url }) => {
    return (
        <div className="h-[528px] pb-6 py-4 px-6 flex flex-col gap-4">
            <div className="flex-1 flex items-center justify-center min-h-0 overflow-auto rounded-xl">
                {image_url ? <img src={image_url} alt="" className="h-full aspect-square object-cover" /> : ''}
            </div>
        </div>
    );
};

export default MenuItemImageModal;
