import { useState } from "react";
import type { ISlot, ILayoutSlot } from "../types";
import { initialSlots } from "../components/pages/layouts/step-one";

export interface LayoutState {
    // Step 1: Product Setup
    slots: ISlot[];
    layoutName: string;
    startDate: string;
    selectedModel: string | number;
    
    // Step 2: Layout Setup
    layoutSlots: ILayoutSlot[];
    layoutRows: number;
    layoutColumns: number;
    theme: string | number;
    aspectRatio: string | number;
}

const initialLayoutState: LayoutState = {
    slots: initialSlots,
    layoutName: "[Osaka] Layout 001",
    startDate: "12:30AM, 20-12-2025",
    selectedModel: "A001",
    layoutSlots: [],
    layoutRows: 4,
    layoutColumns: 4,
    theme: "default",
    aspectRatio: "9:16",
};

export const useLayoutState = (initialState?: Partial<LayoutState>) => {
    const [state, setState] = useState<LayoutState>({
        ...initialLayoutState,
        ...initialState,
    });

    const updateState = (updates: Partial<LayoutState>) => {
        setState((prev) => ({ ...prev, ...updates }));
    };

    return {
        state,
        setState,
        updateState,
        // Individual setters for convenience
        setSlots: (slots: ISlot[] | ((prev: ISlot[]) => ISlot[])) => {
            setState((prev) => ({
                ...prev,
                slots: typeof slots === "function" ? slots(prev.slots) : slots,
            }));
        },
        setLayoutSlots: (layoutSlots: ILayoutSlot[] | ((prev: ILayoutSlot[]) => ILayoutSlot[])) => {
            setState((prev) => ({
                ...prev,
                layoutSlots: typeof layoutSlots === "function" ? layoutSlots(prev.layoutSlots) : layoutSlots,
            }));
        },
        setLayoutName: (layoutName: string) => updateState({ layoutName }),
        setStartDate: (startDate: string) => updateState({ startDate }),
        setSelectedModel: (selectedModel: string | number) => updateState({ selectedModel }),
        setLayoutRows: (layoutRows: number) => updateState({ layoutRows }),
        setLayoutColumns: (layoutColumns: number) => updateState({ layoutColumns }),
        setTheme: (theme: string | number) => updateState({ theme }),
        setAspectRatio: (aspectRatio: string | number) => updateState({ aspectRatio }),
    };
};
