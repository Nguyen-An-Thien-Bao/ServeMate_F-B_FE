import TableCell from '../row-items/table-cell';
import { CheckCircle, Pencil, Copy, Trash2, ClipboardList, HandCoins } from 'lucide-react';
import { useState } from 'react';
import CustomModal from '../../modal';
import { ChipTag } from '../row-items/chip/chip-tag';
import { formatDateTime } from '../../../../utils/timeConvert';
import MenuItemImageModal from '../../modal/menuItem-image-modal';
import OrderListItemModal from '../../modal/orders-listItem-modal';

export interface Order {
    id: number;
    table_detail: Table;
    status: string;
    payment_status: string;
    total_price: string;
    items_detail: Item[];
    created_at: string;
    updated_at: string;
}

export interface Table {
    id: number;
    name: string;
    code: string;
    is_active: boolean;
    tenant_admin: TenantAdmin;
    created_at: string;
    updated_at: string;
}

export interface TenantAdmin {
    id: number;
    role: string;
    username: string;
    created_by: any;
    email: string;
}

export interface Item {
    id: number;
    menu_item: MenuItem;
    quantity: number;
    price: string;
    status: string;
    chef: Chef;
    created_at: string;
    updated_at: string;
}

export interface Chef {
    id: number;
    role: string;
    username: string;
    created_by: number;
    email: string;
}

export interface MenuItem {
    id: number;
    name: string;
    category: number;
    category_name: string;
    price: string;
    image_url: any;
    size: string;
    description: string;
    belong_to: BelongTo;
    created_at: string;
    updated_at: string;
}

export interface BelongTo {
    id: number;
    role: string;
    username: string;
    created_by: any;
    email: string;
}

interface OrderListRowProps {
    data: Order;
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
    onMarkPaid?: (id: number) => void;
}

const OrderListRow: React.FC<OrderListRowProps> = ({ data, idx, onEdit, onDelete, onMarkPaid }) => {
    const [openImageModal, setOpenImageModal] = useState(false);

    const handleEdit = () => {
        onEdit?.(data.id);
    };

    const handleDelete = () => {
        onDelete?.(data.id);
    };

    const handleMarkPaid = () => {
        onMarkPaid?.(data.id);
    };

    const handleOpenImageModal = () => {
        setOpenImageModal(true);
    };

    return (
        <tr className={`even:bg-fill-primary`}>
            <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>
            <TableCell className="truncate">{data.table_detail.name}</TableCell>
            <TableCell>{data.status}</TableCell>
            <TableCell>{data.total_price}</TableCell>
            <TableCell>{data.payment_status}</TableCell>

            <TableCell>
                <button
                    onClick={handleOpenImageModal}
                    className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary transition cursor-pointer"
                    type="button"
                >
                    {data.items_detail ? <ClipboardList size={20} className="text-stroke-brand-primary" /> : <></>}
                </button>
                <CustomModal
                    className="max-w-[1036px]"
                    footer={true}
                    modalName={'Order Items'}
                    open={openImageModal}
                    onClose={() => setOpenImageModal(false)}
                >
                    <OrderListItemModal data={data?.items_detail} />
                </CustomModal>
            </TableCell>

            <TableCell>{formatDateTime(data.created_at)}</TableCell>
            <TableCell>{formatDateTime(data.updated_at)}</TableCell>

            <TableCell>
                <div className="flex items-center gap-2">
                    {/* <button
                        onClick={handleEdit}
                        className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
                        type="button"
                    >
                        <Pencil size={20} className="text-text-black-high" strokeWidth={2.5} />
                    </button>
                    <button
                        onClick={handleDelete}
                        className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
                        type="button"
                    >
                        <Trash2 size={20} className="text-red-600" strokeWidth={2.5} />
                    </button> */}
                    {data.payment_status === 'unpaid' && (
                        <button
                            onClick={handleMarkPaid}
                            className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
                            type="button"
                        >
                            <HandCoins size={20} className="text-red-600" strokeWidth={2.5} />
                        </button>
                    )}
                </div>
            </TableCell>
        </tr>
    );
};

export default OrderListRow;
