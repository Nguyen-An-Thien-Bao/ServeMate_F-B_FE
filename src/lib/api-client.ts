import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { appEnv } from '../configs/app-env';
import { store } from '../redux/store';
import { logout, refreshAccessToken } from '../redux/slices/auth-slice';
import { ROUTE_PATHS } from '../routes/route-path';

export const apiClient: AxiosInstance = axios.create({
    baseURL: appEnv.baseUrl || `${import.meta.env.VITE_BASE_BE_URL}api`,
    timeout: 30000,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
});

export const publicClient: AxiosInstance = axios.create({
    baseURL: appEnv.baseUrl || `${import.meta.env.VITE_BASE_BE_URL}`,
    timeout: 30000,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
});

const refreshClient = axios.create({
    baseURL: appEnv.baseUrl || `${import.meta.env.VITE_BASE_BE_URL}api`,
    timeout: 30000,
});

// Hàng đợi để xử lý các request bị 401 cùng lúc
let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) prom.reject(error);
        else prom.resolve(token!);
    });
    failedQueue = [];
};

// Request Interceptor
apiClient.interceptors.request.use(
    (config) => {
        const accessToken = store.getState().auth.accessToken;

        if (accessToken && config.headers) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }
        // ----------------------

        return config;
    },
    (error) => Promise.reject(error),
);

// Response Interceptor
apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Nếu không có response hoặc không phải lỗi 401, hoặc là lỗi từ API refresh
        if (error.response?.status !== 401 || originalRequest?.url?.includes('/token/refresh')) {
            return Promise.reject(error);
        }

        // Kiểm tra lỗi có phải do token expired không (tùy Backend trả về)
        const errorData = error.response?.data as any;
        const isTokenExpired = errorData?.code === 'token_not_valid' || error.response?.status === 401;

        if (isTokenExpired && !originalRequest._retry) {
            if (isRefreshing) {
                // Nếu đang refresh, trả về một Promise đứng đợi trong queue
                return new Promise((resolve, reject) => {
                    failedQueue.push({
                        resolve: (token: string) => {
                            originalRequest.headers.Authorization = `Bearer ${token}`;
                            resolve(apiClient(originalRequest));
                        },
                        reject: (err: any) => reject(err),
                    });
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = store.getState().auth.refreshToken;

            if (!refreshToken) {
                handleUnauthorized();
                return Promise.reject(error);
            }

            try {
                const response = await refreshClient.post('/token/refresh/', {
                    refresh: refreshToken,
                });

                // LƯU Ý: Kiểm tra chính xác key backend trả về: .access hay .accessToken
                const newAccessToken = response.data.access;
                const newRefreshToken = response.data.refresh; // Có thể có hoặc không

                store.dispatch(
                    refreshAccessToken({
                        accessToken: newAccessToken,
                        refreshToken: newRefreshToken,
                    }),
                );

                processQueue(null, newAccessToken);

                // Thực thi lại request ban đầu với token mới
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return apiClient(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                handleUnauthorized();
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    },
);

const handleUnauthorized = () => {
    store.dispatch(logout());
    if (typeof window !== 'undefined') {
        window.location.href = ROUTE_PATHS.LOGIN;
    }
};

export default apiClient;
