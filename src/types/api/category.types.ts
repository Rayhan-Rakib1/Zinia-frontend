export interface Category {
  _id: string;
  name: string;
  slug: string;
  parent_id: string | null;
  is_active: boolean;
  is_featured?: boolean;
  category_image?: string | null;
  created_at: string;
  updated_at: string;
  children?: Category[];
}

export interface GetCategoriesSuccess {
  success: true;
  data: Category[];
}

export interface GetCategoriesError {
  success: false;
  error: string;
}

export type GetCategoriesResult = GetCategoriesSuccess | GetCategoriesError;
