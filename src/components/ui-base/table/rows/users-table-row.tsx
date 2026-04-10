import TableCell from '../row-items/table-cell';
import { Pencil, Trash2 } from 'lucide-react';
import { formatDateTime } from '../../../../utils/timeConvert';

interface UserRowProps {
    data: {
        id: number;
        role: string;
        username: string;
        created_by: CreatedBy | null;
        email: string;
        password: string;
        created_at: string;
        updated_at: string;
    };
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

export interface CreatedBy {
    id: number;
    role: string;
    username: string;
    created_by: any;
    email: string;
}

const UserRow: React.FC<UserRowProps> = ({ data, idx, onEdit, onDelete }) => {
    const handleEdit = () => {
        onEdit?.(data.id);
    };

    const handleDelete = () => {
        onDelete?.(data.id);
    };

    return (
        <tr className={`even:bg-fill-primary`}>
            <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>
            <TableCell className="capitalize">{data.role === 'tenantAdmin' ? 'tenant admin' : data.role}</TableCell>

            <TableCell>{data.username}</TableCell>
            <TableCell>{data.email}</TableCell>
            <TableCell className="truncate">{data.password}</TableCell>

            <TableCell>{data.created_by ? data.created_by.username : ''}</TableCell>
            <TableCell>{data.created_by ? data.created_by.email : ''}</TableCell>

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

export default UserRow;
