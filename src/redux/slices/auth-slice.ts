import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie';
import type { MenuItem } from '../../layouts/components/shared/menu-items';

export interface User {
    id(menuItems: MenuItem[], role: string, id: any): import('../../layouts/components/shared/menu-items').MenuItem[];
    email: string;
    userId: string;
    sessionId: string;
    exp: number;
    iat: number;
    iss: string;
    username: string;
    tenantId: string;
    role: 'tenantAdmin' | 'waiter' | 'chef';
}

export interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    user: User | null;
    isAuthenticated: boolean;
}

const getStoredTokens = () => {
    if (typeof window === 'undefined') return { accessToken: null, refreshToken: null };
    return {
        accessToken: localStorage.getItem('accessToken'),
        refreshToken: localStorage.getItem('refreshToken'),
    };
};

const setStoredTokens = (accessToken: string | null, refreshToken: string | null) => {
    if (typeof window === 'undefined') return;
    if (accessToken) localStorage.setItem('accessToken', accessToken);
    else localStorage.removeItem('accessToken');

    if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
    else localStorage.removeItem('refreshToken');
};

export const setPermissionsCookie = (permissions: string[], days = 1) => {
    Cookies.set('permissions', JSON.stringify(permissions), {
        expires: days,
        path: '/',
        sameSite: 'Lax',
        secure: true,
    });
};

const decodeToken = (token: string): User | null => {
    try {
        const payload = jwtDecode<any>(token);
        // Kiểm tra hết hạn: exp * 1000 so với thời gian hiện tại
        if (!payload.exp || payload.exp * 1000 < Date.now()) return null;
        return {
            id: payload.id,
            email: payload.email ?? '',
            userId: payload.user_id ?? '',
            sessionId: payload.sessionId ?? '',
            exp: payload.exp,
            iat: payload.iat ?? 0,
            iss: payload.iss ?? '',
            username: payload.username ?? '',
            tenantId: payload.role === 'tenantAdmin' ? payload.user_id : '',
            role: payload.role ?? 'tenantAdmin',
        };
    } catch (error) {
        return null;
    }
};

const { accessToken, refreshToken } = getStoredTokens();
const user = accessToken ? decodeToken(accessToken) : null;

const initialState: AuthState = {
    accessToken,
    refreshToken,
    user,
    isAuthenticated: !!user,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) => {
            const { accessToken, refreshToken } = action.payload;
            const user = decodeToken(accessToken);

            setStoredTokens(accessToken, refreshToken);
            state.accessToken = accessToken;
            state.refreshToken = refreshToken;
            state.user = user;
            state.isAuthenticated = !!user;
        },
        logout: (state) => {
            setStoredTokens(null, null);
            setPermissionsCookie([]);
            state.accessToken = null;
            state.refreshToken = null;
            state.user = null;
            state.isAuthenticated = false;
        },
        refreshAccessToken: (state, action: PayloadAction<{ accessToken: string; refreshToken?: string }>) => {
            const { accessToken, refreshToken } = action.payload;
            // Nếu backend trả về refresh token mới thì dùng, không thì giữ cái cũ
            const currentRefreshToken = refreshToken || state.refreshToken;

            setStoredTokens(accessToken, currentRefreshToken);
            const user = decodeToken(accessToken);

            state.accessToken = accessToken;
            state.refreshToken = currentRefreshToken;
            state.user = user;
            state.isAuthenticated = !!user;
        },
        updateUser: (state, action: PayloadAction<Partial<User>>) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
            }
        },
    },
});

export const { login, logout, refreshAccessToken, updateUser } = authSlice.actions;
export default authSlice.reducer;
