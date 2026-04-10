export const getResults = <T>(data: any): T[] => {
    return Array.isArray(data?.results) ? data.results : [];
};
