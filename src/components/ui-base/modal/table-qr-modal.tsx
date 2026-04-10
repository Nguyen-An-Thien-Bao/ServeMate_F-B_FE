import type React from 'react';
import QRCode from 'react-qr-code';

const TableQRModal: React.FC<{ code: string }> = ({ code }) => {
    return (
        <div className="h-[528px] pb-6 py-4 px-6 flex flex-col gap-4">
            <div className="flex-1 flex items-center justify-center min-h-0 overflow-auto rounded-xl">
                <QRCode value={code} size={400} />
            </div>
        </div>
    );
};

export default TableQRModal;
