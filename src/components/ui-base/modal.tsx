import * as React from "react";
import { Modal, Box } from "@mui/material";
import BaseButton from "./base-button";

interface BaseModalProps  {
  open: boolean;
  onClose: () => void;
  onCancel?: () => void;
  onSave?: () => void;
  children: React.ReactNode;
  modalName: string,
  footer?: boolean,
  className?: string,
  alertMode?: boolean,
  onDelete?: () => void
}

interface AlertModalProps extends BaseModalProps  {
  alertMode: true;
  onDelete: () => void;
}

interface NormalModalProps extends BaseModalProps  {
  alertMode?: false;
  onDelete?: never;
}

type CustomModalProps = AlertModalProps | NormalModalProps;

export default function CustomModal({
  open,
  onClose,
  onCancel,
  onSave,
  children,
  modalName,
  footer = true,
  className = "",
  alertMode = false,
  onDelete
}: CustomModalProps) {
  return (
    <Modal open={open} onClose={onClose} sx={{bgcolor: "rgba(0, 0, 0, 0.6)"}}>
        <div className={`
          ${className} absolute left-2/4 top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col bg-bg-white rounded-2xl 
          shadow-[0px 1px 3px 0px #0000004D, 0px 4px 8px 3px #00000026] w-full outline-none`}>
            {
              alertMode ? 
                <div className="w-full h-full p-4 flex flex-col justify-between">
                    <p className="typo-h3 text-center text-accent-red font-bold">{modalName}</p>
                    <div className="px-6 py-4 gap-4 h-18 flex justify-center items-center">
                      <BaseButton onClick={onCancel} className="text-sm! text-text-black-medium font-semibold! w-20.75" bgcolor="secondary" bsize="sm">Cancel</BaseButton>
                      <BaseButton onClick={onDelete} className="text-sm! text-text-black-medium font-semibold! w-20.75" bsize="sm">Delete</BaseButton>
                    </div>
                </div>
              : <>
                <div className="h-18 px-6 py-4 flex justify-between border-b border-stroke-gray-quaternary">
                  <p className="typo-h3">{modalName}</p>
                  <BaseButton onClick={onClose}className="bg-fill-primary!" bsize="circle"><img className="mt-1" src="/icons/Close.svg" alt=""/></BaseButton>
                </div>
                <div className="flex-1 overflow-auto min-h-0">
                  {children}
                </div>
                {
                  footer && <div className="px-6 py-4 gap-4 h-18 flex justify-end items-center border-t border-stroke-gray-quaternary">
                  <BaseButton onClick={onCancel} className="text-sm! text-text-black-medium font-semibold! w-20.75" bgcolor="secondary" bsize="sm">Cancel</BaseButton>
                  <BaseButton onClick={onSave} className="text-sm! text-text-black-medium font-semibold! w-17" bsize="sm">Save</BaseButton>
                </div>
                }
              </>
            }
        </div>
    </Modal>
  );
}