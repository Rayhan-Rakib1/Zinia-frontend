import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Product } from "@/types"
import { getProductUrl } from "@/lib/urls"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function isBareRemoteUrl(value: string): boolean {
  return /^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(value);
}

export function formatCurrency(amount: number): string {
  return `Tk ${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function calculateDiscountPercentage(
  originalPrice: number,
  currentPrice: number
): number {
  if (!originalPrice || !currentPrice || originalPrice <= currentPrice) {
    return 0;
  }
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function getImageUrl(imagePath: string | undefined | null): string {
  if (!imagePath) {
    return '/placeholder-product.svg';
  }

  const normalizedImagePath = imagePath.trim();

  if (
    normalizedImagePath.startsWith('http://') ||
    normalizedImagePath.startsWith('https://') ||
    normalizedImagePath.startsWith('blob:') ||
    normalizedImagePath.startsWith('data:')
  ) {
    return normalizedImagePath;
  }

  if (isBareRemoteUrl(normalizedImagePath)) {
    return `https://${normalizedImagePath.replace(/^\/+/, '')}`;
  }

  if (normalizedImagePath.startsWith('/') && !normalizedImagePath.startsWith('/uploads')) {
    return normalizedImagePath;
  }

  const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, '');
  if (r2PublicUrl) {
    return `${r2PublicUrl}/${normalizedImagePath.replace(/^\/+/, '')}`;
  }

  if (normalizedImagePath.startsWith('/uploads')) {
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL2 || 'http://localhost:5000';
    return `${serverUrl}${normalizedImagePath}`;
  }

  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL2 || 'http://localhost:5000';
  return `${serverUrl}/${normalizedImagePath.replace(/^\/+/, '')}`;
}

export function getProductDetailUrl(product: Pick<Product, 'slug' | 'category' | 'category_path'>): string {
  return getProductUrl(product);
}
