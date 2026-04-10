import { useState } from 'react';
import type { ModalStatus } from './chip/chip-config';
import CustomModal from '../../modal';
import AlertModal from '../../modal/alert-modal';

interface ActionProps {
    modelID: string;
    status: ModalStatus | string;
    action?: {
        handleDeleteModel: (id: string) => void;
        handlePublishModel: (id: string) => void;
        handleEditModel: (id: string) => void;
        handleDuplicateModel: (id: string) => void;
        handleUnpublishModel: (id: string) => void;
    };
}

const Action: React.FC<ActionProps> = ({ modelID, status, action }) => {
    const [open, setOpen] = useState(false);
    const styles = 'w-5 aspect-square flex items-center justify-center text-center cursor-pointer hover:opacity-60';

    return (
        <div className="flex items-center gap-x-5.5 select-none">
            {status === 'publish' && (
                <>
                    <button className={`${styles}`} onClick={() => action?.handleUnpublishModel(modelID)}>
                        <img className="h-full" src={'/icons/Unpublish.svg'} alt="" />
                    </button>
                </>
            )}

            {status === 'ready' && (
                <>
                    <button className={`${styles}`} onClick={() => action?.handlePublishModel(modelID)}>
                        <img className="h-full" src={'/icons/Publish.svg'} alt="" />
                    </button>
                </>
            )}

            {(status === 'draft' || status === 'ready') && (
                <>
                    <button className={`${styles}`} onClick={() => action?.handleEditModel(modelID)}>
                        <img className="h-full" src={'/icons/Edit.svg'} alt="" />
                    </button>
                </>
            )}

            {status !== 'publish' && (
                <>
                    <button className={`${styles}`} onClick={() => action?.handleDuplicateModel(modelID)}>
                        <img className="h-full" src={'/icons/Duplicate.svg'} alt="" />
                    </button>
                </>
            )}

            {(status === 'draft' || status === 'ready') && (
                <>
                    <button
                        className={`${styles}`}
                        onClick={() => {
                            setOpen(true);
                        }}
                    >
                        <img className="h-full" src={'/icons/Delete.svg'} alt="" />
                    </button>
                </>
            )}
            <CustomModal
                className={`max-w-80 h-40`}
                alertMode={true}
                onCancel={() => setOpen(false)}
                onDelete={() => {
                    action?.handleDeleteModel(modelID);
                    setOpen(false);
                }}
                modalName="Are You Sure?"
                open={open}
                footer={false}
                onClose={() => setOpen(false)}
            >
                <AlertModal />
            </CustomModal>
        </div>
    );
};

export default Action;
