import { Loader2 } from "lucide-react";

function LoadingFallback() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white">
            <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
            <p className="mt-3 text-sm font-medium text-blue-600 tracking-wide">
                Loading...
            </p>
        </div>
    );
}

export default LoadingFallback;
