/**
 * Check if product temperature matches slot temperature
 * @param productTemp - Product temperature: "Cool" | "Both" | "Hot" | undefined
 * @param slotTemp - Slot temperature: "Cool" | "Both" | "Hot" | undefined
 * @returns true if product can be placed in the slot, false otherwise
 */
export const isTemperatureMatch = (
    productTemp: "Cool" | "Both" | "Hot" | undefined,
    slotTemp: "Cool" | "Both" | "Hot" | undefined
): boolean => {
    // If slot accepts "Both", it can accept any product
    if (slotTemp === "Both") {
        return true;
    }

    // If product is "Both", it can go into any slot
    if (productTemp === "Both") {
        return true;
    }

    // If no temperature specified, allow (for backward compatibility)
    if (!productTemp || !slotTemp) {
        return true;
    }

    // Exact match
    return productTemp === slotTemp;
};
