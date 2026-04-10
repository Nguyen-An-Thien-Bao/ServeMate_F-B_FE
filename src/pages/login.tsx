import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BaseTextField as Input } from '../components/ui-base/base-input';
import BaseButton from '../components/ui-base/base-button';
import { ExternalLink } from 'lucide-react';
import { useAppDispatch } from '../hooks/redux-hooks';
// import { login } from "../redux/slices/auth-slice"
import { ROUTE_PATHS } from '../routes/route-path';
import { usePageTitle } from '../hooks/use-page-title';
import { loginApi } from '../services/auth-service';
// import { getPermissonsApi } from "../services/permisson-service"
import { login } from '../redux/slices/auth-slice';

function LoginPage() {
    usePageTitle('LOGIN');
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [userName, setUserName] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [error, setError] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleLogin = async () => {
        if (!userName || !password) {
            setError(true);
            return;
        }

        setIsLoading(true);
        setError(false);

        try {
            const loginResponse = await loginApi({ username: userName, password });
            // const loginResponse = await loginApi({ username: "admin", password: "Htnguyen9@" });

            // Dispatch login với token + refreshToken
            dispatch(
                login({
                    accessToken: loginResponse.access,
                    refreshToken: loginResponse.refresh,
                }),
            );

            navigate(ROUTE_PATHS.TABLE, { replace: true });
        } catch (err) {
            setError(true);
            console.error('Login error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    };

    return (
        <div className="w-full flex gap-10 justify-center items-center h-screen bg-bg-black bg-[radial-gradient(circle_at_10%_90%,#80AF33_-100%,transparent_30%),radial-gradient(circle_at_90%_10%,#3347FF_-100%,transparent_30%)]">
            <div
                className={`w-[540px] ${error ? 'h-[653px]' : 'h-[601px]'} bg-white p-10 rounded-2xl flex flex-col justify-between font-poppins`}
            >
                <div className="w-16 h-[45px]">
                    <img className="" src="/icons/logo1.png" alt="Logo" />
                </div>
                <div className="font-bold text-[32px] leading-[38px] tracking-[1.2%] select-none">
                    <p className="text-fill-black">Welcome to</p>
                    <p className="text-main-1">ServeMate</p>
                </div>
                <p className="text-fill-black text-[16px] leading-6 select-none">
                    Please sign in to access this service
                </p>

                <div className={`${error ? 'h-[324px]' : 'h-[280px]'}`}>
                    <div className={`w-full flex flex-col gap-5`}>
                        <Input
                            variant="mixed"
                            value={userName}
                            onChange={setUserName}
                            className="h-14!"
                            placeholder="Username"
                            size="medium"
                            startIcon={<img src="/icons/User.png" />}
                            onKeyPress={handleKeyPress}
                            disabled={isLoading}
                        />
                        <Input
                            variant="mixed"
                            value={password}
                            onChange={setPassword}
                            className="h-14!"
                            placeholder="Password"
                            size="medium"
                            type={showPassword ? 'text' : 'password'}
                            startIcon={<img src="/icons/Lock.png" />}
                            endIcon={
                                password && (
                                    <button
                                        className="cursor-pointer hover:opacity-80 transition-all"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                    >
                                        <img src="/icons/Visibility.png" />
                                    </button>
                                )
                            }
                            onKeyPress={handleKeyPress}
                            disabled={isLoading}
                        />
                        {error && (
                            <p className="h-5 text-accent-red text-[14px] leading-5">
                                Username or password is incorrect
                            </p>
                        )}
                    </div>

                    <div className={`h-[104px] ${error ? 'mt-8' : 'mt-10'}`}>
                        <BaseButton
                            className="w-full h-14 font-semibold shadow-[inset_0_-2px_0_0_rgba(0,0,0,0.16),inset_0_2px_0_0_rgba(255,255,255,0.38)]"
                            bsize="sm"
                            onClick={handleLogin}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </BaseButton>
                        <a
                            href={ROUTE_PATHS.REGISTER}
                            className="relative mt-4 text-main-1 -translate-x-1/2 left-1/2 flex justify-center items-center cursor-pointer hover:opacity-80 transition-all"
                        >
                            <p className="mt-1">Let's sign up</p>
                            <ExternalLink className="ml-2" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
