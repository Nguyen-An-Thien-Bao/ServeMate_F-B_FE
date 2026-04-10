import TableCell from '../row-items/table-cell';
import { CheckCircle, Pencil, Copy, Trash2, Image } from 'lucide-react';
import { useState } from 'react';
import CustomModal from '../../modal';
import { ChipTag } from '../row-items/chip/chip-tag';
import { formatDateTime } from '../../../../utils/timeConvert';
import MenuItemImageModal from '../../modal/menuItem-image-modal';

interface MenuItemRowProps {
    data: {
        id: number;
        name: string;
        category: string;
        category_name: string;
        price: string;
        image_url: string | '';
        size: string;
        description: string;
        created_at: string;
        updated_at: string;
        belong_to: {
            id: string;
            role: string;
            username: string;
            created_by: number | null;
            email: string;
        };
    };
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

const MenuItemRow: React.FC<MenuItemRowProps> = ({ data, idx, onEdit, onDelete }) => {
    const [openImageModal, setOpenImageModal] = useState(false);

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

            <TableCell className="truncate max-w-60 capitalize">{data.name}</TableCell>
            <TableCell>{data.price}</TableCell>
            <TableCell>{data.category_name}</TableCell>
            <TableCell>{data.size}</TableCell>

            <TableCell>
                <button
                    onClick={handleOpenImageModal}
                    className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary transition cursor-pointer"
                    type="button"
                >
                    {data.image_url ? <Image size={20} className="text-stroke-brand-primary" /> : <></>}
                </button>
                <CustomModal
                    className="max-w-[800px]"
                    footer={false}
                    modalName={`${data.name}`}
                    open={openImageModal}
                    onClose={() => setOpenImageModal(false)}
                >
                    <MenuItemImageModal image_url={data.image_url} />
                </CustomModal>
            </TableCell>

            <TableCell>{data.belong_to.username}</TableCell>

            <TableCell>{data.belong_to.email}</TableCell>

            <TableCell className="truncate">{data.description}</TableCell>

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

export default MenuItemRow;
