import TableCell from "../row-items/table-cell";
import { CheckCircle, Pencil, Copy, Trash2, Monitor } from "lucide-react";
import { useState } from "react";
import CustomModal from "../../modal";
import { useI18n } from "../../../../hooks/use-i18n";
import { ChipTag } from "../row-items/chip/chip-tag";
import { formatDateTime } from "../../../../utils/timeConvert";

interface CategoriesRowProps {
  data: {
    id: number;
    name: string;
    slug: string;
    created_at: string,
    updated_at: string,
    belong_to: {
        id: string,
        role: string,
        username: string,
        created_by: number | null,
        email: string
    }
  };
  idx: number;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}

const CategoriesRow: React.FC<CategoriesRowProps> = ({
  data,
  idx,
  onEdit,
  onDelete,
}) => {
  const { t } = useI18n();

  const handleEdit = () => {
    onEdit?.(data.id);
  };

  const handleDelete = () => {
    onDelete?.(data.id);
  };

  return (
    <tr className={`even:bg-fill-primary`}>
      <TableCell>{data.id < 10 ? `0${data.id}` : data.id}</TableCell>

      <TableCell className="truncate max-w-60 capitalize">{data.name}</TableCell>

      {/* <TableCell>{data.slug}</TableCell> */}

      <TableCell>{data.belong_to.username}</TableCell>

      <TableCell>{data.belong_to.role == "tenantAdmin" ? "Tenant Admin" : data.belong_to.role}</TableCell>

      <TableCell>{data.belong_to.email}</TableCell>

      <TableCell>{formatDateTime(data.created_at)}</TableCell>
      <TableCell>{formatDateTime(data.updated_at)}</TableCell>

      {/* <TableCell>
        <button
          onClick={handleAssignmentClick}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary transition cursor-pointer"
          title={t('common.actions.assignment')}
          type="button"
        >
          <Monitor size={20} className="text-text-black-medium" />
        </button>
        <CustomModal
          className="max-w-[1036px]"
          footer={true}
          modalName={t('common.actions.assignment')}
          open={assignmentModalOpen}
          onClose={() => setAssignmentModalOpen(false)}
        >
          <AssignmentModal layoutId={data.id} />
        </CustomModal>
      </TableCell> */}

      <TableCell>
        <div className="flex items-center gap-2">
          {/* <button
            onClick={handleConfirm}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer "
            title={t('common.actions.confirm')}
            type="button"
          >
            <CheckCircle size={20} className="text-text-black-high" strokeWidth={2.5} />
          </button> */}
          <button
            onClick={handleEdit}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
            title={t('common.actions.edit')}
            type="button"
          >
            <Pencil size={20} className="text-text-black-high" strokeWidth={2.5} />
          </button>
          {/* <button
            onClick={handleDuplicate}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer "
            title={t('common.actions.duplicate')}
            type="button"
          >
            <Copy size={20} className="text-text-black-high" strokeWidth={2.5} />
          </button> */}
          <button
            onClick={handleDelete}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-fill-secondary hover:border-stroke-gray-primary transition cursor-pointer"
            title={t('common.actions.delete')}
            type="button"
          >
            <Trash2 size={20} className="text-red-600" strokeWidth={2.5} />
          </button>
        </div>
      </TableCell>
    </tr>
  );
};

export default CategoriesRow;

