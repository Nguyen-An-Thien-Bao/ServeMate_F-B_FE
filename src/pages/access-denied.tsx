import { useNavigate } from 'react-router-dom';
import BaseButton from '../components/ui-base/base-button';
import { ROUTE_PATHS } from '../routes/route-path';
import { AlertCircle } from 'lucide-react';
import { usePageTitle } from '../hooks/use-page-title';

function AccessDeniedPage() {
    usePageTitle('ACCESS_DENIED');
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1); // Go back to previous page
    };

    const handleGoHome = () => {
        navigate(ROUTE_PATHS.TABLE);
    };

    return (
        <div className="w-full flex items-center justify-center min-h-screen bg-fill-black">
            <div className="bg-white p-10 rounded-2xl flex flex-col items-center gap-6 max-w-md w-full mx-4">
                <div className="w-20 h-20 rounded-full bg-accent-red/10 flex items-center justify-center">
                    <AlertCircle className="w-10 h-10 text-accent-red" />
                </div>

                <div className="text-center">
                    <h1 className="text-2xl font-bold text-fill-black mb-2">Access Denied</h1>
                    <p className="text-fill-black/70 text-base">You don't have permission to access this page.</p>
                    <p className="text-fill-black/50 text-sm mt-2">
                        Please contact your administrator if you believe this is an error.
                    </p>
                </div>

                <div className="flex flex-col gap-3 w-full mt-4">
                    <BaseButton onClick={handleGoBack} className="w-full h-12 font-semibold" bsize="sm">
                        Go Back
                    </BaseButton>
                    <BaseButton
                        onClick={handleGoHome}
                        className="w-full h-12 font-semibold bg-main-1 hover:bg-main-1/90"
                        bsize="sm"
                    >
                        Go to Home
                    </BaseButton>
                </div>
            </div>
        </div>
    );
}

export default AccessDeniedPage;
