'use server';

import { cookies } from 'next/headers';
import axios, { AxiosError } from 'axios';
import { getStorefrontApiUpstreamBaseUrl } from '@/lib/api/upstream-base-url';

const API_BASE_URL = getStorefrontApiUpstreamBaseUrl();

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

async function getCookieHeader(): Promise<string | undefined> {
    const cookieStore = await cookies();
    const entries = cookieStore.getAll();
    if (entries.length === 0) return undefined;
    return entries.map((cookie) => `${cookie.name}=${cookie.value}`).join('; ');
}

async function setAuthCookie(token: string) {
    const cookieStore = await cookies();
    cookieStore.set('access_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
    });
}

async function clearAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete('access_token');
}

async function getAuthCookie() {
    const cookieStore = await cookies();
    return cookieStore.get('access_token');
}

export interface AuthResponse {
    success: boolean;
    message: string;
    data?: unknown;
}

type ApiErrorResponse = {
    message?: string;
};

export async function login(formData: { email: string; password: string }): Promise<AuthResponse> {
    try {
        const cookieHeader = await getCookieHeader();
        const response = await api.post('/auth/login', formData, {
            headers: cookieHeader ? { Cookie: cookieHeader } : undefined,
        });
        const token = response.data?.data?.tokens?.accessToken || response.data?.data?.token || response.data?.token;

        if (token) {
            await setAuthCookie(token);
        }

        return {
            success: true,
            message: response.data?.message || 'Login successful',
            data: response.data?.data,
        };
    } catch (error) {
        await clearAuthCookie();
        const message = axios.isAxiosError(error)
            ? (error as AxiosError<ApiErrorResponse>).response?.data?.message
            : undefined;

        return {
            success: false,
            message: message || 'Invalid email or password',
        };
    }
}

export async function register(formData: {
    name: string;
    email: string;
    password: string;
    phone: string;
}): Promise<AuthResponse> {
    try {
        const cookieHeader = await getCookieHeader();
        const response = await api.post('/auth/register', formData, {
            headers: cookieHeader ? { Cookie: cookieHeader } : undefined,
        });
        const token = response.data?.data?.tokens?.accessToken || response.data?.data?.token || response.data?.token;

        if (token) {
            await setAuthCookie(token);
        }

        return {
            success: true,
            message: response.data?.message || 'Account created successfully',
            data: response.data?.data,
        };
    } catch (error) {
        const message = axios.isAxiosError(error)
            ? (error as AxiosError<ApiErrorResponse>).response?.data?.message
            : undefined;

        return {
            success: false,
            message: message || 'Registration failed. Please try again.',
        };
    }
}

export async function logout(): Promise<AuthResponse> {
    await clearAuthCookie();
    return {
        success: true,
        message: 'Logged out successfully',
    };
}

export async function getCurrentCustomer() {
    try {
        const tokenCookie = await getAuthCookie();
        if (!tokenCookie) {
            return null;
        }

        const cookieHeader = await getCookieHeader();
        const response = await api.get('/auth/me', {
            headers: cookieHeader ? { Cookie: cookieHeader } : {
                Cookie: `access_token=${tokenCookie.value}`,
            },
        });

        return response.data?.data || null;
    } catch {
        // NOTE: We should not call `clearAuthCookie()` here because `getCurrentCustomer`
        // is called during Server Component rendering (e.g. in Navbar), and modifying
        // cookies during rendering is forbidden in Next.js, causing production crashes.
        return null;
    }
}
