import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { getStorefrontApiBaseUrl } from '@/lib/api/base-url';
import type { ApiResponse } from './axios';

const API_BASE_URL = getStorefrontApiBaseUrl();

class ApiClient {
    private axiosInstance: AxiosInstance;

    constructor() {
        this.axiosInstance = axios.create({
            baseURL: API_BASE_URL,
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.axiosInstance.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 401) {
                    if (typeof window !== 'undefined') {
                        window.location.href = '/auth/sign-in';
                    }
                }
                return Promise.reject(error);
            }
        );
    }

    get<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<AxiosResponse<ApiResponse<T>>> {
        return this.axiosInstance.get<ApiResponse<T>>(endpoint, {
            ...config,
            withCredentials: true,
        });
    }

    post<T = unknown, D = unknown>(endpoint: string, data?: D, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<ApiResponse<T>>> {
        return this.axiosInstance.post<ApiResponse<T>>(endpoint, data, {
            ...config,
            withCredentials: true,
        });
    }

    put<T = unknown, D = unknown>(endpoint: string, data?: D, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<ApiResponse<T>>> {
        return this.axiosInstance.put<ApiResponse<T>>(endpoint, data, {
            ...config,
            withCredentials: true,
        });
    }

    patch<T = unknown, D = unknown>(endpoint: string, data?: D, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<ApiResponse<T>>> {
        return this.axiosInstance.patch<ApiResponse<T>>(endpoint, data, {
            ...config,
            withCredentials: true,
        });
    }

    delete<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<AxiosResponse<ApiResponse<T>>> {
        return this.axiosInstance.delete<ApiResponse<T>>(endpoint, {
            ...config,
            withCredentials: true,
        });
    }
}

export const apiClient = new ApiClient();
