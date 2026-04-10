import TableCell from '../row-items/table-cell';
import { Pencil, Trash2, UtensilsCrossed, Download, Image } from 'lucide-react';
import { useState, useRef } from 'react';
import { ChipTag } from '../row-items/chip/chip-tag';
import { formatDateTime } from '../../../../utils/timeConvert';
import QRCode from 'react-qr-code';
import { handleExport } from '../../../../utils/exportPDF';
import CustomModal from '../../modal';
import TableQRModal from '../../modal/table-qr-modal';
import { ROUTE_PATHS } from '../../../../routes/route-path';

interface TableRowProps {
    data: {
        id: number;
        name: string;
        code: string;
        is_active: boolean;
        tenant_admin: {
            id: number;
            role: string;
            username: string;
            created_by: any;
            email: string;
        };
        created_at: string;
        updated_at: string;
    };
    idx: number;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

const TableRow: React.FC<TableRowProps> = ({ data, idx, onEdit, onDelete }) => {
    const [openImageModal, setOpenImageModal] = useState(false);
    const qrValue = `${window.location.origin}/orders/table?code=${data.code}`;
    const qrRef = useRef<HTMLDivElement>(null);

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
            <TableCell>
                <button
                    onClick={handleOpenImageModal}
                    className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary transition cursor-pointer"
                    type="button"
                >
                    <div ref={qrRef}>
                        <QRCode value={qrValue} size={30} />
                    </div>
                </button>
                <CustomModal
                    className="max-w-[800px]"
                    footer={false}
                    modalName={`QR Code: ${data.name}`}
                    open={openImageModal}
                    onClose={() => setOpenImageModal(false)}
                >
                    <TableQRModal code={qrValue} />
                </CustomModal>
            </TableCell>
            <TableCell>{data.is_active ? <UtensilsCrossed className="text-stroke-brand-primary" /> : <></>}</TableCell>
            <TableCell>{data.tenant_admin.username}</TableCell>
            <TableCell>{data.tenant_admin.email}</TableCell>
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
                    <button
                        onClick={() => handleExport(data)}
                        className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
                        type="button"
                    >
                        <Download size={20} className="text-text-black-high" strokeWidth={2.5} />
                    </button>
                </div>
            </TableCell>
        </tr>
    );
};

export default TableRow;
