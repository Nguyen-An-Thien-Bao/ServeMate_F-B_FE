// Product types
export interface IProduct {
    id: string | number;
    thumbnail: string;
    name: string;
    volume: number;
    price: number;
    state: 'new' | 'changed' | 'archived';
    start_date?: string;
    shape?: string;
    productType?: 'cans' | 'glass_bottle' | 'plastic_bottle' | 'other';
    temperature: number | string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
    product_type: string;
    adv_url: string | null;
    used_by: number;
    img: string;
    label: string;
}

// Slot types
export interface ISlot {
    id: string | number;
    product?: IProduct | null;
    status: 'active' | 'inactive';
    shape?: string;
    capacity?: number;
    temperature: 'Cool' | 'Both' | 'Hot';
    productType: 'cans' | 'glass_bottle' | 'plastic_bottle' | 'other';
    row: number; // Row position on the model (1-based)
    col: number; // Column position on the model (1-based; rightmost is 1)
}

// Layout Slot types
export interface ILayoutSlot {
    id: string | number;
    modelSlotId?: string | number | null;
    row: number;
    col: number;
    status?: 'active' | 'inactive';
    label?: 'new' | 'soldout' | 'hot' | null;
    enabled?: boolean; // Enable/disable slot visibility
}

// Model Option types
export interface ModelOption {
    id: string | number;
    modelName: string;
    modelCode: string;
    rows: number;
    columns: number;
    modelSlots: ISlot[];
}

// Label types
export interface ILabel {
    id: string | number;
    labelName: string;
    thumbnail: string;
    createBy: string;
    createDate: string;
}

export interface ApiSuccess<T> {
    data: T;
    message: string;
    status_code: number;
}

export interface ApiFail {
    status_code: number;
    message: string;
    timestamp: string;
    path: string;
}

export interface IModel {
    code: string;
    col: number;
    createdAt: string;
    created_by: string;
    deletedAt: string | null;
    layoutUsing?: number;
    description: string;
    id: string;
    name: string;
    row: number;
    status: string;
    updatedAt: string;
}
