export interface Address {
  _id: string;
  session_id?: string | null;
  customer?: string | null;
  label: string;
  full_name: string;
  phone: string;
  district: string;
  city: string;
  area?: string | null;
  address_line: string;
  is_default: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AddressFormData {
  label: string;
  full_name: string;
  phone: string;
  district: string;
  city: string;
  area: string;
  address_line: string;
  is_default: boolean;
}

export type GetAddressesResult =
  | { success: true; data: Address[] }
  | { success: false; error: string };
