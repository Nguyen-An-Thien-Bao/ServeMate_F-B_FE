import type { DropdownOption } from "../components/ui-base/dropdown/base-dropdown";

// Pagination options for each page
export const PAGINATION_OPTIONS : DropdownOption[] = [
    {
        value: 20,
        label: "20"
    },
    {
        value: 50,
        label: "50"
    },
    {
        value: 100,
        label: "100"
    },
]
/**
 * Add layout steps
 */
export const ADD_LAYOUT_STEPS: { id: 1 | 2 | 3,title: string, label: string }[] = [
    { id: 1,title: "Step 1", label: "Product Setup" },
    { id: 2,title: "Step 2", label: "Layout Setup" },
    { id: 3,title: "Step 3", label: "Preview & Save" },
];

/**
 * Temperature options for product filtering
 */
export const TEMPERATURE_OPTIONS: DropdownOption[] = [
    {
        value: "cool",
        label: "Cool",
    },
    {
        value: "hot",
        label: "Hot",
    },
    {
        value: "normal",
        label: "Normal",
    },
];

export const MODEL_STATUS: DropdownOption[] = [
    {
        value: "draft",
        label: "Draft",
    },
    {
        value: "ready",
        label: "Ready",
    },
    {
        value: "publish",
        label: "Publish",
    },
    {
        value: "inuse",
        label: "In Use",
    },
];

export const DEVICE_STATUS : DropdownOption[] = [
    {
        value: "online",
        label: "Online",
    },
    {
        value: "offline",
        label: "Offline",
    },
]

export const DEVICE_CONFIRM : DropdownOption[] = [
    {
        value: "yes",
        label: "Yes",
    },
    {
        value: "no",
        label: "No",
    },
]

export const LOGS_OPERATION : string[] = [
    "Create Model", "Edit Model", "Publish Model", "Unpublish Model", "Delete Model",
    "Create Layout", "Edit Layout", "Publish Layout", "Unpublish Layout", "Delete Layout",
    "Product Media Change", "Device Media Change (Default Ad)"
]   

/**
 * Shape options for product filtering
 */
export const SHAPE_OPTIONS: DropdownOption[] = [
    {
        value: "250ml",
        label: "250ml",
    },
    {
        value: "350ml",
        label: "350ml",
    },
    {
        value: "400ml",
        label: "400ml",
    },
    {
        value: "500ml",
        label: "500ml",
    },
    {
        value: "1000ml",
        label: "1000ml",
    },
];

/**
 * Theme options for product display
 */
export const THEME_OPTIONS: DropdownOption[] = [
    {
        value: "default",
        label: "Default Theme",
    },
    {
        value: "christmas",
        label: "Christmas Theme",
    },
    {
        value: "japan",
        label: "Japan Culture Theme",
    },
];

export const STATUS_OPTIONS: DropdownOption[] = [
    {
        value: "draft",
        label: "Draft",
    },
    {
        value: "ready",
        label: "Ready",
    },
    {
        value: "publish",
        label: "Publish",
    },
    {
        value: "inuse",
        label: "In Use",
    },
];
