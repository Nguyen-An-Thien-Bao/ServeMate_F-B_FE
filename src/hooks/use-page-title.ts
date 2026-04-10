import { useEffect } from "react";
import { APP_TITLE, getPageMetadata, PAGE_METADATA, type PageMetadata } from "../constants/page-metadata";

/**
 * Custom hook to set page title and metadata
 * Can be used in two ways:
 * 1. usePageTitle("LOGIN") - uses metadata from constants
 * 2. usePageTitle("Custom Title", "Custom description") - uses custom values
 */
export const usePageTitle = (
    titleOrKey: string | keyof typeof PAGE_METADATA,
    description?: string,
    baseTitle: string = APP_TITLE
) => {
    useEffect(() => {
        let pageTitle: string;
        let pageDescription: string | undefined = description;

        // Check if it's a metadata key
        if (titleOrKey in PAGE_METADATA) {
            const metadata = getPageMetadata(titleOrKey as keyof typeof PAGE_METADATA);
            pageTitle = metadata.title;
            pageDescription = metadata.description;
        } else {
            // It's a regular title string
            pageTitle = titleOrKey;
        }

        const fullTitle = pageTitle ? `${pageTitle} | ${baseTitle}` : baseTitle;
        document.title = fullTitle;

        // Update or create meta description tag
        if (pageDescription) {
            let metaDescription = document.querySelector('meta[name="description"]');
            if (!metaDescription) {
                metaDescription = document.createElement("meta");
                metaDescription.setAttribute("name", "description");
                document.head.appendChild(metaDescription);
            }
            metaDescription.setAttribute("content", pageDescription);
        }

        // Cleanup: restore default title when component unmounts
        return () => {
            document.title = baseTitle;
        };
    }, [titleOrKey, description, baseTitle]);
};

/**
 * Hook to set page metadata using metadata object directly
 * @param metadata - PageMetadata object with title and description
 */
export const usePageMetadata = (metadata: PageMetadata) => {
    useEffect(() => {
        const fullTitle = `${metadata.title} | ${APP_TITLE}`;
        
        document.title = fullTitle;

        // Update meta description
        if (metadata.description) {
            let metaDescription = document.querySelector('meta[name="description"]');
            if (!metaDescription) {
                metaDescription = document.createElement("meta");
                metaDescription.setAttribute("name", "description");
                document.head.appendChild(metaDescription);
            }
            metaDescription.setAttribute("content", metadata.description);
        }

        return () => {
            document.title = APP_TITLE;
        };
    }, [metadata]);
};
