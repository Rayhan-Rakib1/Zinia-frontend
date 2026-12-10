export const BANNER_POSITIONS = ["hero_banner", "lookbook_image", "promotional_banner"] as const;

export type BannerPosition = (typeof BANNER_POSITIONS)[number];

export interface Banner {
  _id: string;
  title: string;
  image: string;
  image_desktop?: string | null;
  link?: string | null;
  position: BannerPosition;
  display_order: number;
  is_active: boolean;
  start_date?: string | null;
  end_date?: string | null;
  created_at: string;
  updated_at: string;
}

export interface GetBannersSuccess {
  success: true;
  data: BannerGroup[];
}

export interface GetBannersError {
  success: false;
  error: string;
}

export type GetBannersResult = GetBannersSuccess | GetBannersError;

export interface BannerGroup {
  position: BannerPosition;
  banners: Banner[];
}
