import { formatDateTime } from '../../../../utils/timeConvert';
import TableCell from '../row-items/table-cell';
import { Pencil, Trash2 } from 'lucide-react';
import type { Table } from './orders-table-row';

export interface PaymentsProps {
    data: {
        id: number;
        order: Order;
        stripe_payment_intent: string;
        amount: string;
        method: string;
        currency: string;
        status: string;
        created_at: string;
        updated_at: string;
    };
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

export interface Order {
    id: number;
    table_detail: Table;
    status: string;
    payment_status: string;
    total_price: string;
    items: Item[];
    created_at: string;
}

export interface Item {
    id: number;
    menu_item: number;
    quantity: number;
    price: string;
    status: string;
    chef: number;
}

const PaymentsRow: React.FC<PaymentsProps> = ({ data, idx, onEdit, onDelete }) => {
    const handleEdit = () => {
        onEdit?.(data.id);
    };

    const handleDelete = () => {
        onDelete?.(data.id);
    };
    return (
        <tr className={`even:bg-fill-primary max-h-21.5`}>
            <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>

            <TableCell>{data?.order?.table_detail?.tenant_admin?.username}</TableCell>

            <TableCell className="truncate">{data?.order?.table_detail.name}</TableCell>

            <TableCell>{data.amount}</TableCell>

            <TableCell>{data.status}</TableCell>

            <TableCell>{data.order.status}</TableCell>

            <TableCell>{formatDateTime(data?.created_at)}</TableCell>

            <TableCell>{formatDateTime(data?.updated_at)}</TableCell>
        </tr>
    );
};

export default PaymentsRow;
