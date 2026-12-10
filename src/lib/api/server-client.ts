import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { cookies } from 'next/headers';
import { getStorefrontApiUpstreamBaseUrl } from '@/lib/api/upstream-base-url';
import type { ApiResponse } from './axios';

const API_BASE_URL = getStorefrontApiUpstreamBaseUrl();

class ServerApiClient {
    private axiosInstance: AxiosInstance;

    constructor() {
        this.axiosInstance = axios.create({
            baseURL: API_BASE_URL,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    private async getCookieHeader(): Promise<string | undefined> {
        const cookieStore = await cookies();
        const entries = cookieStore.getAll();
        if (entries.length === 0) return undefined;
        return entries.map((c) => `${c.name}=${c.value}`).join('; ');
    }

    async get<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<AxiosResponse<ApiResponse<T>>> {
        const cookieHeader = await this.getCookieHeader();
        return this.axiosInstance.get<ApiResponse<T>>(endpoint, {
            ...config,
            headers: {
                ...config?.headers,
                ...(cookieHeader ? { Cookie: cookieHeader } : {}),
            },
        });
    }

    async post<T = unknown, D = unknown>(endpoint: string, data?: D, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<ApiResponse<T>>> {
        const cookieHeader = await this.getCookieHeader();
        return this.axiosInstance.post<ApiResponse<T>>(endpoint, data, {
            ...config,
            headers: {
                ...config?.headers,
                ...(cookieHeader ? { Cookie: cookieHeader } : {}),
            },
        });
    }

    async put<T = unknown, D = unknown>(endpoint: string, data?: D, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<ApiResponse<T>>> {
        const cookieHeader = await this.getCookieHeader();
        return this.axiosInstance.put<ApiResponse<T>>(endpoint, data, {
            ...config,
            headers: {
                ...config?.headers,
                ...(cookieHeader ? { Cookie: cookieHeader } : {}),
            },
        });
    }

    async patch<T = unknown, D = unknown>(endpoint: string, data?: D, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<ApiResponse<T>>> {
        const cookieHeader = await this.getCookieHeader();
        return this.axiosInstance.patch<ApiResponse<T>>(endpoint, data, {
            ...config,
            headers: {
                ...config?.headers,
                ...(cookieHeader ? { Cookie: cookieHeader } : {}),
            },
        });
    }

    async delete<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<AxiosResponse<ApiResponse<T>>> {
        const cookieHeader = await this.getCookieHeader();
        return this.axiosInstance.delete<ApiResponse<T>>(endpoint, {
            ...config,
            headers: {
                ...config?.headers,
                ...(cookieHeader ? { Cookie: cookieHeader } : {}),
            },
        });
    }
}

export const serverApiClient = new ServerApiClient();
