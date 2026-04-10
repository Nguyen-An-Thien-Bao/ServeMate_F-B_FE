import TableCell from '../row-items/table-cell';
import { Pencil, Trash2 } from 'lucide-react';
import { ChipTag } from '../row-items/chip/chip-tag';
import { formatDateTime } from '../../../../utils/timeConvert';
import type { MenuItem, Chef } from './orders-table-row';

export interface OrderListItem {
    id: number;
    menu_item: MenuItem;
    quantity: number;
    price: string;
    status: string;
    chef: Chef;
    created_at: string;
    updated_at: string;
}

interface OrderListItemModalRowProps {
    data: OrderListItem;
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

const OrderListItemModalRow: React.FC<OrderListItemModalRowProps> = ({ data, idx, onEdit, onDelete }) => {
    const handleEdit = () => {
        onEdit?.(data.id);
    };

    const handleDelete = () => {
        onDelete?.(data.id);
    };

    return (
        <tr className={`even:bg-fill-primary`}>
            <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>
            <TableCell>{data.menu_item.name}</TableCell>
            <TableCell>{data.menu_item.size}</TableCell>
            <TableCell>{data.quantity}</TableCell>
            <TableCell>{data.status}</TableCell>
            <TableCell>{data.chef?.username ? data.chef.username : ''}</TableCell>
            <TableCell>{formatDateTime(data.created_at)}</TableCell>
            <TableCell>{formatDateTime(data.updated_at)}</TableCell>

            <TableCell>
                <div className="flex items-center gap-2">
                    <button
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
                    </button>
                </div>
            </TableCell>
        </tr>
    );
};

export default OrderListItemModalRow;
