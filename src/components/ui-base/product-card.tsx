import { Card, Box, Divider } from '@mui/material';
import { memo } from 'react';
import type { MenuItem } from './table/rows/orders-table-row';
import defaultImage from '../../../public/default_dish_img.png';

interface ProductCartProps {
    data: MenuItem;
}

type Size = 'S' | 'M' | 'L';
const SIZE_CONFIG: Record<Size, string> = {
    S: 'bg-blue-500',
    M: 'bg-green-500',
    L: 'bg-orange-500',
};

function ProductCard({ data }: ProductCartProps) {
    const { name, category_name, price, image_url, size } = data;

    return (
        <div
            className={`min-h-fit rounded-xl shadow-md overflow-hidden border
             hover:border hover:border-main-1`}
            style={{ transition: 'none' }}
        >
            <Card className="flex flex-col items-start bg-white">
                <div className="flex items-center gap-2">
                    <div className="h-[68px] w-[68px] min-h-[68px] min-w-[68px] flex items-center justify-center p-2 hover:cursor-grab active:cursor-grabbing">
                        <img src={image_url || defaultImage} className="h-full w-full object-contain" />
                    </div>
                    <div className="relative flex-1">
                        {/* Product Name */}
                        <p
                            className={`typo-body-small text-text-black-high font-semibold line-clamp-2 overflow-hidden text-ellipsis mr-1`}
                        >
                            {name}
                        </p>
                    </div>
                </div>

                <Divider className="w-full" />
                <Box className="flex-1 flex flex-col p-2 gap-1.5 relative w-full">
                    {/* Three Column Details */}
                    <div className="flex gap-2 justify-between">
                        <div className="flex flex-col">
                            <span className="typo-body-small text-semibold text-text-black-medium">Category</span>
                            <span className="typo-body-small text-semibold text-text-black-high">{category_name}</span>
                        </div>

                        <div className="flex flex-col">
                            <span className="typo-body-small text-semibold text-text-black-medium">Price</span>
                            <span className="typo-body-small text-semibold text-text-black-high">{price}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="typo-body-small text-semibold text-text-black-medium">Size</span>
                            <span className="typo-body-small text-semibold text-text-black-high">
                                <div className=" top-0 right-0 flex gap-2">
                                    {size && (
                                        <div
                                            className={`
                                                typo-body-xs px-2 py-0.5 rounded-md text-white
                                                ${SIZE_CONFIG[size as Size] || 'bg-gray-400'}
                                            `}
                                        >
                                            {size}
                                        </div>
                                    )}
                                </div>
                            </span>
                        </div>
                    </div>
                </Box>
            </Card>
        </div>
    );
}

export default memo(ProductCard);
