import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import QRCodeLib from 'qrcode';

interface TableData {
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
}

export const handleExportAll = async (tables: TableData[]) => {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a6' });

    for (let i = 0; i < tables.length; i++) {
        const table = tables[i];
        if (i > 0) pdf.addPage();

        const pageWidth = pdf.internal.pageSize.getWidth();

        pdf.setFontSize(16);
        const title = `Table: ${table.name}`;
        const titleWidth = pdf.getTextWidth(title);
        pdf.text(title, (pageWidth - titleWidth) / 2, 20);

        pdf.setFontSize(12);
        const status = `Status: ${table.is_active ? 'Active' : 'Inactive'}`;
        const statusWidth = pdf.getTextWidth(status);
        pdf.text(status, (pageWidth - statusWidth) / 2, 30);

        const qrDataUrl = await QRCodeLib.toDataURL(`${import.meta.env.VITE_BASE_BE_URL}order?table=${table.code}`);
        const qrSize = 50;
        const qrX = (pageWidth - qrSize) / 2;
        pdf.addImage(qrDataUrl, 'PNG', qrX, 35, qrSize, qrSize);
    }

    pdf.save(`All_Tables_Centered.pdf`);
};

export const handleExport = async (data: TableData) => {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a6' });
    const pageWidth = pdf.internal.pageSize.getWidth();
    pdf.setFontSize(16);
    const title = `Table: ${data.name}`;
    const titleWidth = pdf.getTextWidth(title);
    pdf.text(title, (pageWidth - titleWidth) / 2, 20);

    pdf.setFontSize(12);
    const status = `Status: ${data.is_active ? 'Active' : 'Inactive'}`;
    const statusWidth = pdf.getTextWidth(status);
    pdf.text(status, (pageWidth - statusWidth) / 2, 30);

    const qrDataUrl = await QRCodeLib.toDataURL(`${import.meta.env.VITE_BASE_BE_URL}order?table=${data.code}`);
    const qrSize = 50;
    const qrX = (pageWidth - qrSize) / 2;
    pdf.addImage(qrDataUrl, 'PNG', qrX, 35, qrSize, qrSize);

    pdf.save(`Table_${data.name}_${data.id}.pdf`);
};
