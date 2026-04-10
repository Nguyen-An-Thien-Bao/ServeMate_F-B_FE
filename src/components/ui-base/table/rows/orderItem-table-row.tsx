import TableCell from '../row-items/table-cell';
import { CheckCircle, Pencil, Copy, Trash2, CircleCheck } from 'lucide-react';
import { useState } from 'react';
import CustomModal from '../../modal';
import { ChipTag } from '../row-items/chip/chip-tag';
import { formatDateTime } from '../../../../utils/timeConvert';
import OrderListItemModal from '../../modal/orders-listItem-modal';
import type { Item } from './orders-table-row';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../../redux/store';

interface OrderItemListRowProps {
    data: Item;
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
    onMarkDone?: (args: { id: number | string; payload: { status: string } }) => void;
    onAcceptOrder?: (args: { id: number | string; payload: { status: string } }) => void;
}

const OrderItemListRow: React.FC<OrderItemListRowProps> = ({
    data,
    idx,
    onEdit,
    onDelete,
    onMarkDone,
    onAcceptOrder,
}) => {
    const [openImageModal, setOpenImageModal] = useState(false);
    const userRole = useSelector((state: RootState) => state.auth.user?.role);

    const handleMarkDone = () => {
        onMarkDone?.({ id: data.id, payload: { status: 'done' } });
    };

    const handleAcceptOrder = () => {
        onAcceptOrder?.({ id: data.id, payload: { status: 'preparing' } });
    };

    const handleEdit = () => {
        onEdit?.(data.id);
    };

    const handleDelete = () => {
        onDelete?.(data.id);
    };

    const handleOpenImageModal = () => {
        setOpenImageModal(true);
    };

    return (
        <tr className={`even:bg-fill-primary`}>
            <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>
            <TableCell>{data?.chef?.username ? data.chef.username : ''}</TableCell>
            <TableCell>{data.menu_item.category_name}</TableCell>
            <TableCell className="truncate">{data.menu_item.name}</TableCell>
            <TableCell>{data.status}</TableCell>
            <TableCell>{data.menu_item.size}</TableCell>
            <TableCell>{data.quantity}</TableCell>
            <TableCell>{data.price}</TableCell>

            <TableCell>{formatDateTime(data.created_at)}</TableCell>
            <TableCell>{formatDateTime(data.updated_at)}</TableCell>

            <TableCell>
                <div className="flex items-center gap-2">
                    {userRole !== 'chef' ? (
                        <>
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
                        </>
                    ) : (
                        <>
                            {data.status === 'pending' && (
                                <button
                                    onClick={handleAcceptOrder}
                                    className="p-1.5 bg-stroke-brand-primary flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
                                    type="button"
                                >
                                    {/* <CircleCheck size={20} className="text-text-black-high" strokeWidth={2.5} /> */}
                                    Accept
                                </button>
                            )}
                            {data.status === 'preparing' && (
                                <button
                                    onClick={handleMarkDone}
                                    className="p-1.5 bg-stroke-brand-primary flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
                                    type="button"
                                >
                                    {/* <CircleCheck size={20} className="text-text-black-high" strokeWidth={2.5} /> */}
                                    Done
                                </button>
                            )}
                        </>
                    )}
                </div>
            </TableCell>
        </tr>
    );
};

export default OrderItemListRow;
