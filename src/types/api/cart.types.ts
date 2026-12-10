export interface CartItem {
  _id: string;
  product: {
    _id: string;
    name: string;
    slug: string;
    images: string[];
    type: 'SIMPLE' | 'VARIABLE';
    status: 'DRAFT' | 'ACTIVE' | 'OUT_OF_STOCK' | 'DISCONTINUED';
    stock_quantity?: number;
    price?: number;
    compare_at_price?: number;
    category?: {
      _id: string;
      name: string;
      slug: string;
    };
    category_path?: Array<{
      _id: string;
      name: string;
      slug: string;
    }>;
  };
  variant?: {
    _id: string;
    sku: string;
    price: number;
    compare_at_price?: number;
    stock_quantity: number;
    variant: Array<{
      name: string;
      value: string;
    }>;
    is_active: boolean;
  } | null;
  quantity: number;
  price: number;
  compare_at_price?: number;
  subtotal?: number;
  discount?: number;
  total?: number;
}

export interface Cart {
  _id: string;
  session_id?: string | null;
  items: CartItem[];
  total_items: number;
  subtotal?: number;
  discount?: number;
  total_discount?: number;
  total_price: number;
  created_at: string;
  updated_at: string;
}

export interface AddToCartInput {
  product: string;
  quantity: number;
  variant?: string;
}

export interface RemoveFromCartInput {
  product: string;
  variant?: string;
}

export interface UpdateQuantityInput {
  product: string;
  quantity: number;
  variant?: string;
}

export interface AddToCartSuccess {
  success: true;
  data: Cart;
  message: string;
}

export interface AddToCartError {
  success: false;
  error: string;
}

export interface GetCartSuccess {
  success: true;
  data: Cart;
}

export interface GetCartError {
  success: false;
  error: string;
}

export interface UpdateQuantitySuccess {
  success: true;
  data: Cart;
  message?: string;
}

export interface UpdateQuantityError {
  success: false;
  error: string;
}

export interface RemoveFromCartSuccess {
  success: true;
  data: Cart;
  message?: string;
}

export interface RemoveFromCartError {
  success: false;
  error: string;
}

export type AddToCartResult = AddToCartSuccess | AddToCartError;
export type GetCartResult = GetCartSuccess | GetCartError;
export type UpdateQuantityResult = UpdateQuantitySuccess | UpdateQuantityError;
export type RemoveFromCartResult = RemoveFromCartSuccess | RemoveFromCartError;
