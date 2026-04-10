import type { Dispatch, SetStateAction } from "react"

interface ModalCellProps {
    label?: string | number,
    children?: React.ReactNode,
    setOpen: Dispatch<SetStateAction<boolean>>
}

const ModalCell: React.FC<ModalCellProps> = ({
  label,
  setOpen,
  children,
}) => {
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="capitalize typo-body-medium text-accent-blue hover:cursor-pointer"
      >
        {label}
      </button>
      {children}
    </>
  );
};

export default ModalCell