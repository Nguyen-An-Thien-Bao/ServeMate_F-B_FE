// product-type.const.ts
export const ProductType = {
  CANS: 1,
  GLASS_BOTTLE: 2,
  PET_BOTTLE: 3,
} as const;

export type ProductType =
  (typeof ProductType)[keyof typeof ProductType];

export const PRODUCT_TYPE_OPTIONS = [
  { value: ProductType.CANS, label: "Cans" },
  { value: ProductType.GLASS_BOTTLE, label: "Glass Bottle" },
  { value: ProductType.PET_BOTTLE, label: "PET Bottle" },
];

export const PRODUCT_TYPE_LABEL_MAP: Record<ProductType, string> = {
  [ProductType.CANS]: "Cans",
  [ProductType.GLASS_BOTTLE]: "Glass Bottle",
  [ProductType.PET_BOTTLE]: "PET Bottle",
};

export const PRODUCT_TYPE_API_MAP: Record<string, ProductType> = {
  "Can": ProductType.CANS,
  "Glass Bottle": ProductType.GLASS_BOTTLE,
  "PET Bottle": ProductType.PET_BOTTLE,
};

export const PRODUCT_TYPE_API_REVERSE_MAP: Record<ProductType, string> = {
  [ProductType.CANS]: "Can",
  [ProductType.GLASS_BOTTLE]: "Glass Bottle",
  [ProductType.PET_BOTTLE]: "PET Bottle",
};
